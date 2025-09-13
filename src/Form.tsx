import React, { Suspense, lazy, useState, type FormEvent } from "react";

const SuccessModal = lazy(() => import("./SuccessModal"));

function Form() {
  type formData = {
    fullName?: string;
    email?: string;
    age?: number;
    course?: string;
    gender?: string;
    agree?: boolean;
  };

  const [inputs, setInputs] = useState<formData>({});
  const [isOpen, setOpen] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const target = e.target;
    const name = target.name;
    const value = target.type === "checkbox" ? target.checked : target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setOpen(true);
  };

  const style = {
    form: {
      width: "50%",
      borderRadius: "10px",
      background: "#ddfdff",
      padding: "10px",
    },

    label: {
      display: "block",
      color: "blue",
    },

    inputText: {
      width: "80%",
      height: "20px",
      padding: "8px",
      borderRadius: "5px",
      background: "#fff",
      marginBottom: "10px",
      marginTop: "4px",
      border: "1px solid #eee",
    },

    select: {
      width: "83%",
      height: "40px",
      padding: "8px",
      borderRadius: "5px",
      background: "#fff",
      marginBottom: "10px",
      marginTop: "4px",
      border: "1px solid #eee",
    },

    check: {
      margin: "10px 0px 10px 0px",
    },

    button: {
      border: "none",
      borderRadius: "5px",
      color: "#fff",
      background: "blue",
      padding: "10px 12px",
      cursor: "pointer",
    },
  };

  return (
    <>
      <form style={style.form} onSubmit={handleSubmit}>
        <div>
          <label htmlFor="" style={style.label}>
            Full Name:
          </label>
          <input
            type="text"
            name="fullName"
            value={inputs.fullName}
            onChange={handleChange}
            placeholder="Enter your name"
            style={style.inputText}
          />
        </div>

        <div>
          <label htmlFor="" style={style.label}>
            Email:
          </label>
          <input
            type="email"
            name="email"
            value={inputs.email}
            onChange={handleChange}
            placeholder="i.e getom@gmail.com"
            style={style.inputText}
          />
        </div>

        <div>
          <label htmlFor="" style={style.label}>
            Age:
          </label>
          <input
            type="number"
            name="age"
            value={inputs.age}
            onChange={handleChange}
            placeholder="Enter your age"
            style={style.inputText}
          />
        </div>

        <div style={style.check}>
          <label htmlFor="" style={style.label}>
            Gender:
          </label>
          <div>
            <input
              type="radio"
              name="gender"
              value={"Male"}
              checked={inputs.gender === "Male"}
              onChange={handleChange}
            />{" "}
            <span>Male</span>
          </div>
          <div>
            <input
              type="radio"
              name="gender"
              value={"Female"}
              checked={inputs.gender === "Female"}
              onChange={handleChange}
            />{" "}
            <span>Female</span>
          </div>
        </div>

        <div>
          <label htmlFor="" style={style.label}>
            Select a course
          </label>
          <select
            name="course"
            value={inputs.course}
            onChange={handleChange}
            style={style.select}
          >
            <option disabled selected>
              --Choose courses--
            </option>
            <option value="React">React</option>
            <option value="HTML">HTML</option>
            <option value="CSS">CSS</option>
            <option value="php">php</option>
            <option value="Node.js">Node.js</option>
            <option value="mysql">msql</option>
          </select>
        </div>

        <div style={style.check}>
          <input type="checkbox" name="agree" checked={inputs.agree} />{" "}
          <span>I agree to the terms and conditions.</span>
        </div>

        <div>
          <input type="submit" style={style.button} />
        </div>
      </form>
      <Suspense fallback={<div>Loading...</div>}>
        <SuccessModal isOpen={isOpen} onClose={() => setOpen(false)}>
          <h1>Your Data</h1>
          <p>
            So your name is {inputs.fullName} and email is {inputs.email}, so
            you are {inputs.age} years old, a {inputs.gender}, your selected
            course is {inputs.course}
          </p>
        </SuccessModal>
      </Suspense>
    </>
  );
}

export default Form;
