/**
 * A small working copy of how Ferrovyn seals a message, for the demo.
 * One random key encrypts the text, then that key is wrapped for each reader.
 * It uses AES-GCM and P-256 because every browser has them. Ferrovyn itself
 * uses XChaCha20-Poly1305 and X25519, and signs the result.
 */
export type Reader = { name: string; keys: CryptoKeyPair };
export type Envelope = {
  eph_pk: string;
  nonce: string;
  ct: string;
  keys: { recipient: string; nonce: string; key: string }[];
};

const CURVE = { name: "ECDH", namedCurve: "P-256" };

const b64 = (data: ArrayBuffer | Uint8Array<ArrayBuffer>) =>
  btoa(String.fromCharCode(...new Uint8Array(data)));
const bytes = (text: string) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
const nonce = () => crypto.getRandomValues(new Uint8Array(12));

export const makeKeys = () => crypto.subtle.generateKey(CURVE, false, ["deriveKey"]);

const shared = (mine: CryptoKey, theirs: CryptoKey) =>
  crypto.subtle.deriveKey({ name: "ECDH", public: theirs }, mine, { name: "AES-GCM", length: 256 }, false, [
    "encrypt",
    "decrypt",
  ]);

export async function seal(text: string, readers: Reader[]): Promise<Envelope> {
  const once = await makeKeys();
  const raw = crypto.getRandomValues(new Uint8Array(32));
  const content = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt"]);
  const iv = nonce();
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, content, new TextEncoder().encode(text));
  const keys = await Promise.all(
    readers.map(async (r) => {
      const wrapIv = nonce();
      const wrap = await shared(once.privateKey, r.keys.publicKey);
      const key = await crypto.subtle.encrypt({ name: "AES-GCM", iv: wrapIv }, wrap, raw);
      return { recipient: r.name, nonce: b64(wrapIv), key: b64(key) };
    }),
  );
  const pk = await crypto.subtle.exportKey("raw", once.publicKey);
  return { eph_pk: b64(pk), nonce: b64(iv), ct: b64(ct), keys };
}

/** The text, or null when none of the wrapped keys is for this reader. */
export async function open(e: Envelope, reader: Reader): Promise<string | null> {
  const pk = await crypto.subtle.importKey("raw", bytes(e.eph_pk), CURVE, false, []);
  const wrap = await shared(reader.keys.privateKey, pk);
  for (const k of e.keys) {
    try {
      const raw = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(k.nonce) }, wrap, bytes(k.key));
      const content = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]);
      const text = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(e.nonce) }, content, bytes(e.ct));
      return new TextDecoder().decode(text);
    } catch {
      // Wrapped for someone else: try the next one.
    }
  }
  return null;
}
