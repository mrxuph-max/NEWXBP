import CryptoJS from 'crypto-js'

const PASSWORD = 'jcpt'
const SALT = CryptoJS.lib.WordArray.create([0, 1, 2, 3, 4, 5, 6, 7])
const KEY_SIZE = 128 / 32
const ITERATIONS = 10000

function generateKey(password: string): CryptoJS.lib.WordArray {
  return CryptoJS.PBKDF2(password, SALT, {
    keySize: KEY_SIZE,
    iterations: ITERATIONS,
    hasher: CryptoJS.algo.SHA1,
  })
}

export const AESUtils = {
  encrypt(plainText: string): string {
    const key = generateKey(PASSWORD)
    return CryptoJS.AES.encrypt(plainText, key, {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7,
    }).toString()
  },

  decrypt(encryptedText: string): string {
    const key = generateKey(PASSWORD)
    const bytes = CryptoJS.AES.decrypt(encryptedText, key, {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7,
    })
    return bytes.toString(CryptoJS.enc.Utf8)
  },
}
