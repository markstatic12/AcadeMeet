const MAX_FILE = 5 * 1024 * 1024;
const MAX_ENCODED = 200 * 1024;

const readFile = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("We couldn't read that file. Please try another one."));
    reader.readAsDataURL(file);
  });

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("That file isn't a picture we can open. Try a JPG or PNG."));
    image.src = src;
  });

/**
 * Shrink a picture to fit `maxWidth` x `maxHeight` and under 200 KB, as a JPEG data URL.
 * Throws an Error whose message can be shown as it is.
 */
export const compressImage = async (file, { maxWidth, maxHeight, quality }) => {
  if (file.size > MAX_FILE) throw new Error('That picture is over 5 MB. Please choose a smaller one.');

  const image = await loadImage(await readFile(file));
  const ratio = Math.min(1, maxWidth / image.width, maxHeight / image.height);
  const canvas = document.createElement('canvas');
  canvas.width = image.width * ratio;
  canvas.height = image.height * ratio;
  canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);

  let level = quality;
  let encoded = canvas.toDataURL('image/jpeg', level);
  while (encoded.length > MAX_ENCODED && level > 0.1) {
    level -= 0.05;
    encoded = canvas.toDataURL('image/jpeg', level);
  }
  if (encoded.length > MAX_ENCODED) {
    throw new Error("We couldn't make that picture small enough. Please try a simpler one.");
  }
  return encoded;
};
