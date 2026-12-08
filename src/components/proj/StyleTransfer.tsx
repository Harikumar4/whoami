/**
 * Real output of the notebook: a CC0 photo of the Taj Mahal painted in the style of
 * Hokusai's Great Wave (public domain). The result sweeps in over the original photo.
 */
const SRC = "/projects/nst";

export default function StyleTransfer() {
  return (
    <div className="nst" aria-label="The Taj Mahal photo repainted in the style of The Great Wave">
      <div className="nst-inputs">
        <figure>
          <img src={`${SRC}/content.webp`} alt="Content: photo of the Taj Mahal" loading="lazy" />
          <figcaption>content</figcaption>
        </figure>
        <span className="nst-plus">+</span>
        <figure>
          <img src={`${SRC}/style.webp`} alt="Style: The Great Wave off Kanagawa by Hokusai" loading="lazy" />
          <figcaption>style</figcaption>
        </figure>
      </div>

      <div className="nst-arrow">
        <span>VGG-19</span>
      </div>

      <figure className="nst-out">
        <div className="nst-frame">
          <img src={`${SRC}/content.webp`} alt="" loading="lazy" />
          <img className="nst-paint" src={`${SRC}/output.webp`} alt="Output: the Taj Mahal in the style of The Great Wave" loading="lazy" />
          <span className="nst-edge" />
        </div>
        <figcaption>output</figcaption>
      </figure>
    </div>
  );
}
