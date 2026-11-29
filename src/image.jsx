import "./style/imagecollection.css"


import cinematic1 from "./assets/cinematic_01.jpg";
import cinematic2 from "./assets/cinematic_02.jpg";
import cinematic3 from "./assets/cinematic_03.jpg";
import cinematic4 from "./assets/cinematic_04.jpg";

import portrait1 from "./assets/portrait_01.jpg";
import portrait2 from "./assets/portrait_02.jpg";
import portrait3 from "./assets/portrait_03.jpg";
import portrait4 from "./assets/portrait_04.jpg";

import wide1 from "./assets/wide_angle_01.jpg";
import wide2 from "./assets/wide_angle_02.jpg";
import wide3 from "./assets/wide_angle_03.jpg";
import wide4 from "./assets/wide_angle_04.jpg";

import wildlife1 from "./assets/wildlife_01.jpg";
import wildlife2 from "./assets/wildlife_02.jpg";
import wildlife3 from "./assets/wildlife_03.jpg";
import wildlife4 from "./assets/wildlife_04.jpg";

function Images() {
  const categories = [
    { 
      title: "Cinematic",
      images: [cinematic1, cinematic2, cinematic3, cinematic4],
    },
    {
      title: "Portrait",
      images: [portrait1, portrait2, portrait3, portrait4],
    },
    {
      title: "Wide Angle",
      images: [wide1, wide2, wide3, wide4],
    },
    {
      title: "Wildlife",
      images: [wildlife1, wildlife2, wildlife3, wildlife4],
    },
  ];

  return (
    <div className="images-section">

      {categories.map((category) => (
        <section key={category.title} className="image-category">
          <h2>{category.title}</h2>

          <div className="image-grid">
            {category.images.map((image, index) => (
              <div className="image-card" key={image}>
                <img src={image} alt={`${category.title} ${index + 1}`} />

                <div className="image-content">
                  <h3>
                    {category.title} {index + 1}
                  </h3>

                  <p>Explore our {category.title.toLowerCase()} collection.</p>

                  <button id="view">View More</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

















export default Images