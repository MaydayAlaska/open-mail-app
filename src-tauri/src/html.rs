//! Pulizia dell'HTML che arriva da terzi.

use std::collections::{HashMap, HashSet};

use ammonia::{Builder, UrlRelative};

fn base<'a>() -> Builder<'a> {
    let mut b = Builder::default();
    b.add_tags(["font", "center"])
        .add_tag_attributes("font", ["color", "face", "size"])
        .add_generic_attributes(["style", "align", "dir"])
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
        .add_generic_attributes(["class", "id", "bgcolor", "width", "height", "valign", "dir"])
        .add_tag_attributes("table", ["border", "cellpadding", "cellspacing"])
        .add_url_schemes(["data", "cid"]);
    b.clean(html).to_string()
}

/// Per l'editor e per ciò che inviamo: solo testo formattato, senza immagini né fogli di stile,
/// perché finisce nella pagina dell'app.
pub fn for_editing(html: &str) -> String {
    let properties: HashSet<&str> = [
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
    .into();
    let mut b = base();
    b.rm_tags(["img"]).filter_style_properties(properties);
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
    fn keeps_the_writing_direction_of_what_we_send() {
        assert!(for_editing(r#"<div dir="rtl">x</div>"#).contains(r#"dir="rtl""#));
    }

    #[test]
    fn embeds_inline_images() {
        let images = HashMap::from([("a@b".to_string(), "data:image/png;base64,AA==".to_string())]);
        assert!(inline_images(r#"<img src="cid:a@b">"#, &images).contains("data:image/png"));
    }
}
