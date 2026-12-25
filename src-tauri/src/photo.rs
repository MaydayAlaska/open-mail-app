//! La foto scelta per un contatto: da un file o da un link, sempre salvata come JPEG quadrato.

use std::io::Cursor;
use std::net::{IpAddr, SocketAddr};
use std::time::Duration;

use base64::engine::general_purpose::STANDARD;
use base64::Engine;
use image::codecs::jpeg::JpegEncoder;
use image::{imageops::FilterType, DynamicImage, ImageDecoder, ImageFormat, ImageReader, Limits, Rgb, RgbImage};
use reqwest::Url;

const MAX_INPUT: usize = 10 * 1024 * 1024;
const MAX_SIDE: u32 = 8000;
const SIZE: u32 = 400;
const QUALITY: u8 = 85;

/// JPEG 400×400: ritaglio al centro, trasparenze su bianco, orientamento applicato, niente metadati.
pub fn to_jpeg(bytes: &[u8]) -> Result<Vec<u8>, String> {
    let unreadable = |_| tr!("photo.unreadable_image").to_string();
    if bytes.len() > MAX_INPUT {
        return Err(tr!("photo.the_image_exceeds_10_mb").into());
    }
    let mut reader = ImageReader::new(Cursor::new(bytes)).with_guessed_format().map_err(|e| e.to_string())?;
    if !matches!(
        reader.format(),
        Some(ImageFormat::Jpeg | ImageFormat::Png | ImageFormat::WebP | ImageFormat::Gif)
    ) {
        return Err(tr!("photo.format_not_accepted_use_jpeg_png").into());
    }
    let mut limits = Limits::default();
    limits.max_image_width = Some(MAX_SIDE);
    limits.max_image_height = Some(MAX_SIDE);
    reader.limits(limits);
    let mut decoder = reader.into_decoder().map_err(unreadable)?;
    let orientation = decoder.orientation().map_err(unreadable)?;
    let mut picture = DynamicImage::from_decoder(decoder).map_err(unreadable)?;
    picture.apply_orientation(orientation);
    let square = picture.resize_to_fill(SIZE, SIZE, FilterType::Lanczos3).to_rgba8();
    let flat = RgbImage::from_fn(SIZE, SIZE, |x, y| {
        let [r, g, b, a] = square.get_pixel(x, y).0;
        let over = |c: u8| ((u32::from(c) * u32::from(a) + 255 * (255 - u32::from(a))) / 255) as u8;
        Rgb([over(r), over(g), over(b)])
    });
    let mut out = Vec::new();
    JpegEncoder::new_with_quality(&mut out, QUALITY).encode_image(&flat).map_err(|e| e.to_string())?;
    Ok(out)
}

pub fn data_url(jpeg: &[u8]) -> String {
    format!("data:image/jpeg;base64,{}", STANDARD.encode(jpeg))
}

/// I byte di una `data:` o di un base64 semplice.
pub fn decode(data: &str) -> Result<Vec<u8>, String> {
    let data = data.split_once(";base64,").map_or(data, |(_, rest)| rest);
    if data.len() > MAX_INPUT / 3 * 4 + 4 {
        return Err(tr!("photo.the_image_exceeds_10_mb").into());
    }
    STANDARD.decode(data).map_err(|_| tr!("photo.unreadable_image").into())
}

/// Vero per gli indirizzi di Internet: un link non deve raggiungere il computer o la rete di casa.
fn public(ip: IpAddr) -> bool {
    match ip {
        IpAddr::V4(v4) => {
            let [a, b, ..] = v4.octets();
            !(v4.is_private()
                || v4.is_loopback()
                || v4.is_link_local()
                || v4.is_broadcast()
                || v4.is_multicast()
                || v4.is_documentation()
                || a == 0
                || a >= 240
                || (a == 100 && (64..128).contains(&b)))
        }
        IpAddr::V6(v6) => match v6.to_ipv4_mapped() {
            Some(v4) => public(IpAddr::V4(v4)),
            // Solo gli indirizzi globali (2000::/3).
            None => v6.segments()[0] & 0xe000 == 0x2000,
        },
    }
}

/// Scarica senza credenziali né cookie, seguendo i rinvii uno alla volta.
async fn download(link: &str) -> Result<Vec<u8>, String> {
    let mut url = Url::parse(link.trim()).map_err(|_| tr!("photo.invalid_link"))?;
    for _ in 0..5 {
        let host = url.host_str().filter(|_| url.scheme() == "https").ok_or(tr!("photo.an_https_link_is_required"))?.to_string();
        let port = url.port_or_known_default().unwrap_or(443);
        let bare = host.trim_start_matches('[').trim_end_matches(']');
        let found: Vec<SocketAddr> =
            tokio::net::lookup_host((bare, port)).await.map_err(|_| tr!("photo.site_not_found"))?.collect();
        if found.is_empty() || !found.iter().all(|a| public(a.ip())) {
            return Err(tr!("photo.the_link_points_to_a_local").into());
        }
        // Ci si collega proprio agli indirizzi controllati.
        let client = reqwest::Client::builder()
            .https_only(true)
            .user_agent(concat!("OpenMail/", env!("CARGO_PKG_VERSION")))
            .timeout(Duration::from_secs(30))
            .redirect(reqwest::redirect::Policy::none())
            .resolve_to_addrs(&host, &found)
            .no_proxy()
            .build()
            .map_err(|e| e.to_string())?;
        let mut response = client.get(url.clone()).send().await.map_err(|_| tr!("photo.the_image_cannot_be_downloaded"))?;
        if response.status().is_redirection() {
            let next = response.headers().get("location").and_then(|v| v.to_str().ok());
            url = next.and_then(|n| url.join(n).ok()).ok_or(tr!("photo.invalid_redirect"))?;
            continue;
        }
        if !response.status().is_success() {
            return Err(tr!("photo.the_site_answered", status = response.status()));
        }
        let mut body = Vec::new();
        while let Some(chunk) = response.chunk().await.map_err(|_| tr!("photo.download_interrupted"))? {
            body.extend_from_slice(&chunk);
            if body.len() > MAX_INPUT {
                return Err(tr!("photo.the_image_exceeds_10_mb").into());
            }
        }
        return Ok(body);
    }
    Err(tr!("photo.too_many_redirects").into())
}

async fn converted(bytes: Vec<u8>) -> Result<String, String> {
    let jpeg = tauri::async_runtime::spawn_blocking(move || to_jpeg(&bytes)).await.map_err(|e| e.to_string())??;
    Ok(data_url(&jpeg))
}

/// L'anteprima già convertita di un file scelto dalla pagina.
#[tauri::command]
pub async fn photo_from_file(data: String) -> Result<String, String> {
    converted(decode(&data)?).await
}

#[tauri::command]
pub async fn photo_from_link(url: String) -> Result<String, String> {
    converted(download(&url).await?).await
}

#[cfg(test)]
mod tests {
    use super::*;

    fn png(width: u32, height: u32) -> Vec<u8> {
        let mut out = Cursor::new(Vec::new());
        DynamicImage::new_rgba8(width, height).write_to(&mut out, ImageFormat::Png).unwrap();
        out.into_inner()
    }

    #[test]
    fn makes_a_square_jpeg_over_white() {
        let jpeg = to_jpeg(&png(30, 10)).unwrap();
        let picture = image::load_from_memory_with_format(&jpeg, ImageFormat::Jpeg).unwrap().to_rgb8();
        assert_eq!(picture.dimensions(), (400, 400));
        assert!(picture.get_pixel(200, 200).0.iter().all(|c| *c > 250));
    }

    #[test]
    fn refuses_other_formats() {
        assert!(to_jpeg(b"<svg xmlns='http://www.w3.org/2000/svg'/>").is_err());
        assert!(to_jpeg(&vec![0; MAX_INPUT + 1]).is_err());
    }

    #[test]
    fn links_stay_on_the_internet() {
        for ip in ["127.0.0.1", "10.0.0.1", "192.168.1.1", "169.254.1.1", "100.64.0.1", "::1", "fd00::1", "::ffff:127.0.0.1"] {
            assert!(!public(ip.parse().unwrap()), "{ip}");
        }
        assert!(public("93.184.216.34".parse().unwrap()) && public("2606:4700::1".parse().unwrap()));
    }
}
