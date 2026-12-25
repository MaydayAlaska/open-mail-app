//! Disiscrizione con un clic (RFC 8058). L'indirizzo lo sceglie chi spedisce, perciò la richiesta va
//! solo in HTTPS, senza seguire rinvii e mai verso il computer o la rete locale.

use std::net::{IpAddr, Ipv4Addr, SocketAddr};
use std::time::Duration;

use reqwest::{redirect::Policy, Url};

/// Vero se l'intestazione `List-Unsubscribe-Post` dichiara che basta una richiesta.
pub fn one_click(post: Option<&str>) -> bool {
    post.is_some_and(|p| {
        let small: String = p.chars().filter(|c| !c.is_whitespace()).collect::<String>().to_ascii_lowercase();
        small == "list-unsubscribe=one-click"
    })
}

fn public_v4(ip: Ipv4Addr) -> bool {
    let [a, b, ..] = ip.octets();
    !(a == 0
        || ip.is_loopback()
        || ip.is_private()
        || ip.is_link_local()
        || ip.is_broadcast()
        || ip.is_documentation()
        || ip.is_multicast()
        // Rete condivisa degli operatori, prove di rete e indirizzi riservati.
        || (a == 100 && (64..128).contains(&b))
        || (a == 198 && (18..20).contains(&b))
        || a >= 240)
}

/// Vero solo per un indirizzo di Internet: né questo computer, né la rete di casa.
fn public(ip: IpAddr) -> bool {
    match ip {
        IpAddr::V4(v4) => public_v4(v4),
        // Solo il blocco pubblico 2000::/3; 2002::/16 (6to4) può nascondere un indirizzo locale.
        IpAddr::V6(v6) => match v6.to_ipv4_mapped() {
            Some(v4) => public_v4(v4),
            None => v6.segments()[0] & 0xe000 == 0x2000 && v6.segments()[0] != 0x2002,
        },
    }
}

fn accepted(url: &str) -> Result<Url, String> {
    let refused = || tr!("unsubscribe.the_unsubscribe_address_is_not_allowed").to_string();
    let url = Url::parse(url).map_err(|_| refused())?;
    let plain = url.scheme() == "https" && url.username().is_empty() && url.password().is_none();
    if plain && url.host_str().is_some() { Ok(url) } else { Err(refused()) }
}

/// Chiede al mittente di togliere l'indirizzo dalla lista.
#[tauri::command]
pub async fn unsubscribe(url: String) -> Result<(), String> {
    let url = accepted(&url)?;
    let host = url.host_str().unwrap_or_default().trim_matches(['[', ']']).to_string();
    let port = url.port_or_known_default().unwrap_or(443);
    let failed = |_| tr!("unsubscribe.the_sender_did_not_respond").to_string();
    let addresses: Vec<SocketAddr> = tokio::net::lookup_host((host.as_str(), port)).await.map_err(failed)?.collect();
    if addresses.is_empty() || !addresses.iter().all(|a| public(a.ip())) {
        return Err(tr!("unsubscribe.the_unsubscribe_address_points_to_the").into());
    }
    let client = reqwest::Client::builder()
        .redirect(Policy::none())
        .timeout(Duration::from_secs(20))
        // Si collega agli indirizzi appena controllati, non a quelli di una seconda ricerca.
        .resolve_to_addrs(&host, &addresses)
        .no_proxy()
        .build()
        .map_err(|e| e.to_string())?;
    let response = client
        .post(url)
        .header("Content-Type", "application/x-www-form-urlencoded")
        .body("List-Unsubscribe=One-Click")
        .send()
        .await
        .map_err(|_| tr!("unsubscribe.the_sender_did_not_respond").to_string())?;
    if response.status().is_success() {
        Ok(())
    } else {
        Err(tr!("unsubscribe.the_sender_answered_with_an_error", p0 = response.status().as_u16()))
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn only_the_declared_header_counts() {
        assert!(one_click(Some(" List-Unsubscribe=One-Click\r\n")));
        assert!(!one_click(Some("List-Unsubscribe=Two")) && !one_click(None));
    }

    #[test]
    fn only_plain_https_is_accepted() {
        assert!(accepted("https://news.example/u?id=1").is_ok());
        for bad in ["http://news.example/u", "mailto:a@b.it", "https://user:pw@news.example/", "file:///etc/passwd", ""] {
            assert!(accepted(bad).is_err(), "{bad}");
        }
    }

    #[test]
    fn the_local_network_is_refused() {
        for bad in ["127.0.0.1", "10.0.0.1", "192.168.1.1", "172.16.0.1", "169.254.169.254", "100.64.0.1", "0.0.0.0", "::1", "::", "fe80::1", "fd00::1", "::ffff:127.0.0.1", "2002:7f00:1::"] {
            assert!(!public(bad.parse().unwrap()), "{bad}");
        }
        assert!(public("93.184.216.34".parse().unwrap()) && public("2606:2800:220:1::1".parse().unwrap()));
    }
}
