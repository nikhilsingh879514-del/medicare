import React from "react";
import { RowsPhotoAlbum } from "react-photo-album";
import { photos } from "./GallaryData";
import "./GallaryPage.css";

const GallaryPage = () => {
  return (
    <section className="gallery-section">

      <div className="container">

        <div className="gallery-heading">
          <span>OUR GALLERY</span>

          <h1>Hospital Gallery</h1>

          <p>
            Explore our modern healthcare facilities, experienced doctors,
            advanced technology, and patient-friendly environment.
          </p>
        </div>

        <div className="gallery-wrapper">
          <RowsPhotoAlbum
            photos={photos}
            targetRowHeight={260}
            spacing={20}
          />
        </div>

      </div>

    </section>
  );
};

export default GallaryPage;