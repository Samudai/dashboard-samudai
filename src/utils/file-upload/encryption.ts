import CryptoJS from 'crypto-js';

export const encrypt = (fileArray: any) => {
  const wordArray = CryptoJS.lib.WordArray.create(fileArray);
  const encrypted = CryptoJS.AES.encrypt(
    wordArray,
    process.env.REACT_APP_ENC_KEY!
  ).toString();
  return encrypted;
};

function convertWordArrayToUint8Array(wordArray: any) {
  var arrayOfWords = wordArray.hasOwnProperty('words') ? wordArray.words : [];
  var length = wordArray.hasOwnProperty('sigBytes')
    ? wordArray.sigBytes
    : arrayOfWords.length * 4;
  var uInt8Array = new Uint8Array(length),
    index = 0,
    word,
    i;
  for (i = 0; i < length; i++) {
    word = arrayOfWords[i];
    uInt8Array[index++] = word >> 24;
    uInt8Array[index++] = (word >> 16) & 0xff;
    uInt8Array[index++] = (word >> 8) & 0xff;
    uInt8Array[index++] = word & 0xff;
  }
  return uInt8Array;
}

export const decrypt = (file: File) => {
  const reader = new FileReader();

  reader.onload = () => {
    const encryptedData: any = reader.result;
    const decryptedData = CryptoJS.AES.decrypt(
      encryptedData,
      process.env.REACT_APP_ENC_KEY!
    );

    const typedArray = convertWordArrayToUint8Array(decryptedData);

    const decryptedFile = new Blob([typedArray]);

    const a = document.createElement('a');
    const url = window.URL.createObjectURL(decryptedFile);
    const filename = file.name.replace('.enc', '');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };
  reader.readAsText(file);
};
