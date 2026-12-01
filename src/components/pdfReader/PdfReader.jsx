import React, { useContext } from "react";
import "./pdfReader.css";
import { ThemeContext } from "../context";

const PdfReader = () => {
  const theme = useContext(ThemeContext);
  const darkMode = theme.state.darkMode;

  return (
    <section className="pdf-reader" data-theme={darkMode ? "dark" : "light"}>
      <div className="pdf-reader-header">
        <div>
          <span className="pdf-reader-label">AI Project</span>
          <h2 className="pdf-reader-title">Chat with PDF</h2>
          <p className="pdf-reader-desc">
            Upload a PDF and ask questions to get answers from your document.
          </p>
        </div>
        <a
          className="pdf-reader-open"
          href="https://t-chatpdf.streamlit.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in New Tab
        </a>
      </div>

      <div className="pdf-reader-frame">
        <iframe
          src="https://t-chatpdf.streamlit.app/?embedded=true"
          title="Chat with PDF - AI PDF Reader"
          loading="lazy"
          allow="clipboard-read; clipboard-write"
        />
      </div>
    </section>
  );
};

export default PdfReader;
