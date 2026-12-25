//! Cifratura dei contenuti dell'archivio locale (AES-256-GCM). La chiave sta nel portachiavi:
//! chi copia il solo file non legge posta, messaggi in uscita e rubrica.

use base64::engine::general_purpose::STANDARD as BASE64;
use base64::Engine as _;
use ring::aead::{Aad, LessSafeKey, Nonce, UnboundKey, AES_256_GCM, NONCE_LEN};
use ring::rand::{SecureRandom, SystemRandom};

use crate::mail;

/// I ":" tengono la voce fuori dalla portata dei comandi chiamati dalla pagina.
const KEY_ENTRY: &str = "db:key";
/// Il byte nullo non compare in un testo JSON né all'inizio di un messaggio.
const MAGIC: &[u8] = b"\0oma1";

/// La chiave dell'archivio, se c'è.
pub struct Vault(Option<LessSafeKey>);

impl Vault {
    pub fn plain() -> Self {
        Vault(None)
    }

    pub fn new(key: &[u8]) -> Self {
        Vault(UnboundKey::new(&AES_256_GCM, key).ok().map(LessSafeKey::new))
    }

    /// La chiave dal portachiavi; `create` solo se l'archivio non è ancora cifrato, così una
    /// chiave che al momento non si trova non viene mai rimpiazzata.
    pub fn from_keyring(create: bool) -> Self {
        let decode = |text: String| BASE64.decode(text).map(|k| Vault::new(&k)).unwrap_or_else(|_| Vault::plain());
        match mail::find_password(KEY_ENTRY) {
            Ok(Some(text)) => decode(text),
            Ok(None) if create => {
                let mut key = [0u8; 32];
                if SystemRandom::new().fill(&mut key).is_err()
                    || mail::store_password(KEY_ENTRY, &BASE64.encode(key)).is_err()
                {
                    return Vault::plain();
                }
                // Si usa solo una chiave che il portachiavi restituisce davvero.
                match mail::find_password(KEY_ENTRY) {
                    Ok(Some(text)) => decode(text),
                    _ => Vault::plain(),
                }
            }
            _ => Vault::plain(),
        }
    }

    pub fn has_key(&self) -> bool {
        self.0.is_some()
    }

    pub fn seal(&self, data: &[u8]) -> Result<Vec<u8>, String> {
        let Some(key) = &self.0 else { return Ok(data.to_vec()) };
        let fail = || tr!("crypt.local_archive_encryption_failed").to_string();
        let mut nonce = [0u8; NONCE_LEN];
        SystemRandom::new().fill(&mut nonce).map_err(|_| fail())?;
        let mut body = data.to_vec();
        key.seal_in_place_append_tag(Nonce::assume_unique_for_key(nonce), Aad::empty(), &mut body)
            .map_err(|_| fail())?;
        Ok([MAGIC, &nonce, &body].concat())
    }

    /// I dati scritti prima della cifratura tornano come sono.
    pub fn open(&self, data: Vec<u8>) -> Result<Vec<u8>, String> {
        let Some(sealed) = data.strip_prefix(MAGIC) else { return Ok(data) };
        let fail = || tr!("crypt.local_archive_the_encrypted_data_cannot").to_string();
        let key = self.0.as_ref().ok_or_else(fail)?;
        let (nonce, body) = sealed.split_at_checked(NONCE_LEN).ok_or_else(fail)?;
        let nonce = Nonce::try_assume_unique_for_key(nonce).map_err(|_| fail())?;
        let mut body = body.to_vec();
        let len = key.open_in_place(nonce, Aad::empty(), &mut body).map_err(|_| fail())?.len();
        body.truncate(len);
        Ok(body)
    }
}
