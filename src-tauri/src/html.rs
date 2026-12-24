//! Pulizia dell'HTML che arriva da terzi.

use std::collections::{HashMap, HashSet};

use ammonia::{Builder, UrlRelative};

fn base<'a>() -> Builder<'a> {
    let mut b = Builder::default();
    b.add_tags(["font", "center"])
        .add_tag_attributes("font", ["color", "face", "size"])
        .add_generic_attributes(["style", "align", "dir"])
        // Il titolo del documento non fa parte del messaggio: va tolto insieme al testo.
        .add_clean_content_tags(["title"])
        .link_rel(Some("noopener noreferrer"))
        .url_relative(UrlRelative::Deny);
    b
}

/// Per la lettura: conserva l'aspetto. Il risultato va comunque mostrato in un riquadro isolato,
/// che blocca script e contenuti remoti.
pub fn for_reading(html: &str) -> String {
    let mut b = base();
    b.add_tags(["style"])
        .rm_clean_content_tags(["style"])
        .add_generic_attributes(["class", "bgcolor", "width", "height", "valign", "dir"])
        .add_tag_attributes("table", ["border", "cellpadding", "cellspacing"])
        .add_url_schemes(["data", "cid"]);
    b.clean(html).to_string()
}

/// Le proprietà di stile che il testo scritto può avere.
fn text_properties() -> HashSet<&'static str> {
    [
        "color",
        "background-color",
        "font-family",
        "font-size",
        "font-weight",
        "font-style",
        "text-align",
        "text-decoration",
        "text-decoration-line",
        "margin-left",
    ]
    .into()
}

/// Per l'editor e per ciò che incolliamo: solo testo formattato, senza immagini né fogli di stile,
/// perché finisce nella pagina dell'app.
pub fn for_editing(html: &str) -> String {
    let mut b = base();
    b.rm_tags(["img"]).filter_style_properties(text_properties());
    b.clean(html).to_string()
}

/// Un'immagine incorporata nel messaggio da spedire, con l'identificativo che la richiama.
#[derive(Debug, PartialEq)]
pub struct Inline {
    pub cid: String,
    /// Tipo MIME, per esempio `image/png`.
    pub kind: &'static str,
    pub data: Vec<u8>,
}

/// Il tipo di un'immagine, solo se i primi byte sono davvero quelli del formato dichiarato.
fn image_kind(declared: &str, data: &[u8]) -> Option<&'static str> {
    match declared {
        "png" if data.starts_with(&[0x89, b'P', b'N', b'G']) => Some("image/png"),
        "jpeg" | "jpg" if data.starts_with(&[0xFF, 0xD8, 0xFF]) => Some("image/jpeg"),
        "gif" if data.starts_with(b"GIF8") => Some("image/gif"),
        "webp" if data.len() > 12 && &data[..4] == b"RIFF" && &data[8..12] == b"WEBP" => Some("image/webp"),
        _ => None,
    }
}

/// `data:image/<tipo>;base64,<dati>` → immagine verificata.
fn decode_data_image(value: &str) -> Option<(&'static str, Vec<u8>)> {
    use base64::Engine as _;
    let rest = value.trim().strip_prefix("data:image/")?;
    let (declared, payload) = rest.split_once(";base64,")?;
    let payload: String = payload.split_whitespace().collect();
    let data = base64::engine::general_purpose::STANDARD.decode(payload).ok()?;
    image_kind(&declared.to_ascii_lowercase(), &data).map(|kind| (kind, data))
}

fn body_builder<'a>(remote_images: bool, found: Option<std::sync::Arc<std::sync::Mutex<Vec<Inline>>>>) -> Builder<'a> {
    let mut b = base();
    b.add_tag_attributes("img", ["src", "alt", "width", "height"])
        .add_url_schemes(["data", "cid"])
        .filter_style_properties(text_properties())
        .attribute_filter(move |element, attribute, value| {
            // `data:` e `cid:` servono solo alle immagini: nei collegamenti non sono ammessi.
            if attribute == "href" {
                let url = value.trim().to_ascii_lowercase();
                let allowed = ["https://", "http://", "mailto:", "tel:"].iter().any(|s| url.starts_with(s));
                return allowed.then(|| value.into());
            }
            if (element, attribute) != ("img", "src") {
                return Some(value.into());
            }
            if let Some((kind, data)) = decode_data_image(value) {
                // Nel messaggio da spedire l'immagine diventa una parte a sé, richiamata dal suo cid.
                return match &found {
                    Some(found) => {
                        let mut found = found.lock().unwrap_or_else(|p| p.into_inner());
                        let cid = format!("img{}-{}@open-mail-app", found.len() + 1, random_hex());
                        found.push(Inline { cid: cid.clone(), kind, data });
                        Some(format!("cid:{cid}").into())
                    }
                    None => Some(value.trim().to_string().into()),
                };
            }
            // Le immagini remote solo dove le ha scelte chi scrive (la firma), mai in ciò che si legge.
            (remote_images && value.trim().to_ascii_lowercase().starts_with("https://")).then(|| value.into())
        });
    b
}

fn random_hex() -> String {
    use ring::rand::SecureRandom as _;
    let mut bytes = [0u8; 8];
    let _ = ring::rand::SystemRandom::new().fill(&mut bytes);
    bytes.iter().map(|b| format!("{b:02x}")).collect()
}

/// Per riaprire una bozza nell'editor: come il testo scritto, più le immagini che l'utente vi ha
/// inserito (solo quelle incorporate, mai indirizzi remoti).
pub fn for_body(html: &str) -> String {
    body_builder(false, None).clean(html).to_string()
}

/// Per ciò che si spedisce: le immagini incorporate escono dall'HTML e diventano parti del
/// messaggio, richiamate con `cid:`. Restano i collegamenti `https:` delle immagini della firma.
pub fn for_sending(html: &str) -> (String, Vec<Inline>) {
    let found = std::sync::Arc::new(std::sync::Mutex::new(Vec::new()));
    let clean = body_builder(true, Some(found.clone())).clean(html).to_string();
    let images = std::mem::take(&mut *found.lock().unwrap_or_else(|p| p.into_inner()));
    (clean, images)
}

/// Per le firme: formattazione e immagini, ma niente fogli di stile né posizionamento. Le immagini
/// possono essere incorporate (`data:image/...`) o `https:`; gli altri indirizzi si tolgono, e
/// `data:` non è ammesso nei collegamenti.
pub fn for_signature(html: &str) -> String {
    let properties: HashSet<&str> = [
        "color",
        "background-color",
        "font-family",
        "font-size",
        "font-weight",
        "font-style",
        "line-height",
        "text-align",
        "text-decoration",
        "text-decoration-line",
        "vertical-align",
        "margin",
        "margin-left",
        "padding",
        "width",
        "height",
        "max-width",
        "border",
    ]
    .into();
    let mut b = base();
    b.add_tag_attributes("img", ["alt", "width", "height", "src"])
        .add_tag_attributes("table", ["border", "cellpadding", "cellspacing", "width"])
        .add_tag_attributes("td", ["width", "height", "valign", "colspan", "rowspan"])
        .add_url_schemes(["data", "cid"])
        .filter_style_properties(properties)
        .attribute_filter(|element, attribute, value| {
            let url = value.trim().to_ascii_lowercase();
            let allowed = match (element, attribute) {
                ("img", "src") => {
                    url.starts_with("https://")
                        || url.starts_with("cid:")
                        || ["png", "jpeg", "jpg", "gif", "webp"]
                            .iter()
                            .any(|kind| url.starts_with(&format!("data:image/{kind};base64,")))
                }
                (_, "href") => ["https://", "http://", "mailto:", "tel:"].iter().any(|s| url.starts_with(s)),
                _ => true,
            };
            allowed.then(|| value.into())
        });
    b.clean(html).to_string()
}

/// Sostituisce i riferimenti `cid:` con le immagini incluse nel messaggio.
pub fn inline_images(html: &str, images: &HashMap<String, String>) -> String {
    let mut out = html.to_string();
    for (cid, data) in images {
        for quote in ['"', '\''] {
            out = out.replace(&format!("{quote}cid:{cid}{quote}"), &format!("{quote}{data}{quote}"));
        }
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    const HOSTILE: &str = r#"<style>p{color:red}</style><p style="position:fixed;color:blue" onclick="x()">Ciao</p>
<script>alert(1)</script><iframe src="https://x.it"></iframe><form action="https://x.it"><input></form>
<a href="javascript:alert(1)">a</a><a href="https://esempio.it">b</a><img src="https://traccia.it/p.gif" onerror="x()">
<meta http-equiv="refresh" content="0;url=https://x.it"><base href="https://x.it">"#;

    #[test]
    fn drops_the_document_title() {
        let html = "<html><head><title>Ricevuta</title></head><body><p>Ciao</p></body></html>";
        for clean in [for_reading(html), for_editing(html)] {
            assert!(!clean.contains("Ricevuta"), "{clean}");
            assert!(clean.contains("Ciao"));
        }
    }

    #[test]
    fn removes_active_content() {
        for clean in [for_reading(HOSTILE), for_editing(HOSTILE)] {
            for bad in ["<script", "onclick", "onerror", "javascript:", "<iframe", "<form", "<input", "<meta", "<base"] {
                assert!(!clean.contains(bad), "{bad} in {clean}");
            }
            assert!(clean.contains("https://esempio.it"));
        }
    }

    #[test]
    fn editing_variant_cannot_load_or_cover_anything() {
        let clean = for_editing(HOSTILE);
        assert!(!clean.contains("<img") && !clean.contains("<style") && !clean.contains("position"), "{clean}");
        assert!(clean.contains("color:blue"), "{clean}");
    }

    #[test]
    fn signature_keeps_images_but_nothing_active() {
        let hostile = r#"<p style="position:fixed;color:blue;background:url(https://t.it/x)" onclick="x()">Ciao</p>
<img src="data:image/png;base64,AA==" alt="logo"><img src="https://logo.it/a.png" srcset="https://t.it/p.gif 2x">
<img src="http://t.it/p.gif"><img src="data:text/html;base64,AA=="><img src="javascript:x()">
<a href="data:text/html;base64,AA==">d</a><a href="javascript:x()">j</a><a href="https://esempio.it">b</a>
<svg><a xlink:href="javascript:x()"><text>s</text></a></svg><math><mi>m</mi></math><style>p{color:red}</style>
<script>alert(1)</script><iframe src="https://x.it"></iframe><form action="https://x.it"><input></form>"#;
        let clean = for_signature(hostile);
        for bad in [
            "onclick", "position", "url(", "srcset", "http://t.it", "data:text", "javascript:", "<svg", "<math",
            "<style", "<script", "<iframe", "<form", "<input", "xlink",
        ] {
            assert!(!clean.contains(bad), "{bad} in {clean}");
        }
        for good in ["data:image/png;base64,AA==", "https://logo.it/a.png", "https://esempio.it", "color:blue"] {
            assert!(clean.contains(good), "{good} not in {clean}");
        }
    }

    const PNG: &str = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z8DwHwAFAAH/q842iQAAAABJRU5ErkJggg==";

    #[test]
    fn sent_images_become_parts_called_by_cid() {
        let html = format!(
            r#"<p>Ciao</p><img src="data:image/png;base64,{PNG}" alt="a"><img src="https://logo.it/a.png">
<img src="data:image/jpeg;base64,{PNG}"><img src="http://t.it/p.gif"><img src="data:text/html;base64,AA==" onerror="x()">"#
        );
        let (clean, images) = for_sending(&html);
        // Solo l'immagine vera: l'altra dichiara un formato che i byte non hanno.
        assert_eq!(images.len(), 1, "{clean}");
        assert_eq!(images[0].kind, "image/png");
        assert!(images[0].data.starts_with(&[0x89, b'P', b'N', b'G']));
        assert!(clean.contains(&format!("src=\"cid:{}\"", images[0].cid)), "{clean}");
        assert!(clean.contains("https://logo.it/a.png"), "{clean}");
        for bad in ["data:", "http://t.it", "onerror", "text/html", "base64"] {
            assert!(!clean.contains(bad), "{bad} in {clean}");
        }
    }

    #[test]
    fn links_cannot_carry_data_or_cid() {
        let html = r#"<a href="data:text/html;base64,AA==">d</a><a href="cid:x@y">c</a><a href="javascript:x()">j</a>
<a href="https://esempio.it">b</a><a href="mailto:a@b.it">m</a>"#;
        for clean in [for_body(html), for_sending(html).0] {
            for bad in ["data:", "cid:", "javascript:"] {
                assert!(!clean.contains(bad), "{bad} in {clean}");
            }
            assert!(clean.contains("https://esempio.it") && clean.contains("mailto:a@b.it"), "{clean}");
        }
    }

    #[test]
    fn drafts_reopen_with_their_images_but_without_remote_ones() {
        let html = format!(r#"<img src="data:image/png;base64,{PNG}"><img src="https://t.it/p.gif"><script>x</script>"#);
        let clean = for_body(&html);
        assert!(clean.contains("data:image/png;base64,"), "{clean}");
        assert!(!clean.contains("t.it") && !clean.contains("<script"), "{clean}");
    }

    #[test]
    fn keeps_the_writing_direction_of_what_we_send() {
        assert!(for_editing(r#"<div dir="rtl">x</div>"#).contains(r#"dir="rtl""#));
    }

    #[test]
    fn embeds_inline_images() {
        let images = HashMap::from([("a@b".to_string(), "data:image/png;base64,AA==".to_string())]);
        assert!(inline_images(r#"<img src="cid:a@b">"#, &images).contains("data:image/png"));
    }
}
