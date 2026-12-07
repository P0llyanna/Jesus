import React, { useState } from 'react';
import nativityCardImg from '../assets/nativity-card.jpg';
import './ShowcaseImageSection.css';

interface FormData {
  name: string;
  rollNumber: string;
  department: string;
  section: string;
}

const INITIAL_FORM: FormData = {
  name: '',
  rollNumber: '',
  department: '',
  section: '',
};

export const ShowcaseImageSection: React.FC = () => {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setSubmitted(false);
  };

  return (
    <section
      id="register-form"
      className="showcase-section"
      aria-label="Pre-Christmas 2K26 Registration"
    >
      <div className="showcase-section__container">
        <img
          src={nativityCardImg}
          alt="Christmas nativity illustration with Mary, Joseph, baby Jesus in a manger, and festive holiday border"
          className="showcase-section__image"
        />

        <div className="showcase-section__overlay">
          <div className="nativity-form-wrap">
            <h2 className="nativity-form__title">Pre-Christmas 2K26</h2>
            <div className="nativity-form__rule" aria-hidden="true" />

            {submitted ? (
              <div className="nativity-form__success" role="status">
                <p className="nativity-form__success-heading">
                  Merry Christmas, {formData.name || 'Friend'}!
                </p>
                <p className="nativity-form__success-text">
                  Your details for Pre-Christmas 2K26 have been noted.
                </p>
                <button
                  type="button"
                  className="nativity-form__submit"
                  onClick={handleReset}
                >
                  Register Another
                </button>
              </div>
            ) : (
              <form className="nativity-form" onSubmit={handleSubmit}>
                <div className="nativity-form__field">
                  <label htmlFor="reg-name" className="nativity-form__label">
                    Name
                  </label>
                  <input
                    id="reg-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    className="nativity-form__input"
                  />
                </div>

                <div className="nativity-form__field">
                  <label htmlFor="reg-roll" className="nativity-form__label">
                    Roll number
                  </label>
                  <input
                    id="reg-roll"
                    name="rollNumber"
                    type="text"
                    required
                    placeholder="Enter your roll number"
                    value={formData.rollNumber}
                    onChange={handleChange}
                    className="nativity-form__input"
                  />
                </div>

                <div className="nativity-form__field">
                  <label htmlFor="reg-dept" className="nativity-form__label">
                    Department
                  </label>
                  <input
                    id="reg-dept"
                    name="department"
                    type="text"
                    required
                    placeholder="Enter your department"
                    value={formData.department}
                    onChange={handleChange}
                    className="nativity-form__input"
                  />
                </div>

                <div className="nativity-form__field">
                  <label htmlFor="reg-section" className="nativity-form__label">
                    Section
                  </label>
                  <input
                    id="reg-section"
                    name="section"
                    type="text"
                    required
                    placeholder="Enter your section"
                    value={formData.section}
                    onChange={handleChange}
                    className="nativity-form__input"
                  />
                </div>

                <button type="submit" className="nativity-form__submit">
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
