const BASE64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/='

export const Base64 = {
  encode(input: string): string {
    let output = ''
    let i = 0
    const str = encodeURIComponent(input).replace(/%([0-9A-F]{2})/g, (_match, p1) =>
      String.fromCharCode(parseInt(p1, 16)),
    )

    let chr1: number, chr2: number, chr3: number
    let enc1: number, enc2: number, enc3: number, enc4: number

    while (i < str.length) {
      chr1 = str.charCodeAt(i++)
      chr2 = str.charCodeAt(i++)
      chr3 = str.charCodeAt(i++)

      enc1 = chr1 >> 2
      enc2 = ((chr1 & 3) << 4) | (chr2 >> 4)
      enc3 = ((chr2 & 15) << 2) | (chr3 >> 6)
      enc4 = chr3 & 63

      if (isNaN(chr2)) {
        enc3 = enc4 = 64
      } else if (isNaN(chr3)) {
        enc4 = 64
      }

      output +=
        BASE64_CHARS.charAt(enc1) +
        BASE64_CHARS.charAt(enc2) +
        BASE64_CHARS.charAt(enc3) +
        BASE64_CHARS.charAt(enc4)
    }
    return output
  },

  decode(input: string): string {
    let output = ''
    let i = 0

    const inputStr = input.replace(/[^A-Za-z0-9+/=]/g, '')

    while (i < inputStr.length) {
      const enc1 = BASE64_CHARS.indexOf(inputStr.charAt(i++))
      const enc2 = BASE64_CHARS.indexOf(inputStr.charAt(i++))
      const enc3 = BASE64_CHARS.indexOf(inputStr.charAt(i++))
      const enc4 = BASE64_CHARS.indexOf(inputStr.charAt(i++))

      const chr1 = (enc1 << 2) | (enc2 >> 4)
      const chr2 = ((enc2 & 15) << 4) | (enc3 >> 2)
      const chr3 = ((enc3 & 3) << 6) | enc4

      output += String.fromCharCode(chr1)
      if (enc3 !== 64) {
        output += String.fromCharCode(chr2)
      }
      if (enc4 !== 64) {
        output += String.fromCharCode(chr3)
      }
    }

    return decodeURIComponent(
      output
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join(''),
    )
  },
}
