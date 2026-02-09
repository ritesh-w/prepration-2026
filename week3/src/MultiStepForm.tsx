import { useReducer } from "react";

const initialState = {
  step: 1,
  formData: {
    name: "",
    email: "",
    age: "",
    gender: "",
  },
  errors: {
    name: "",
    email: "",
    age: "",
    gender: "",
  },
};

const reducer = (state, action) => {
  switch (action.type) {
    case "UPDATE_FORM_DATA":
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.field]: action.value,
        },
      };
    case "NEXT_STEP":
      return {
        ...state,
        step: state.step + 1,
      };
    case "PREVIOUS_STEP":
      return {
        ...state,
        step: state.step - 1,
      };
    case "SET_ERROR":
      return {
        ...state,
        errors: {
          ...state.errors,
          [action.field]: action.error,
        },
      };
    case "RESET_ERRORS":
      return {
        ...state,
        errors: {
          name: "",
          email: "",
          age: "",
          gender: "",
        },
      };
    case "RESET_FORM":
      return initialState;
    default:
      return state;
  }
};

const MultiStepForm = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleInputChange = (field, value) => {
    handleResetErrors();
    dispatch({ type: "UPDATE_FORM_DATA", field, value });
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (state.step === 1) {
      if (!state.formData.name) {
        handleSetError("name", "Name is required");
        return;
      }
      if (!state.formData.email) {
        handleSetError("email", "Email is required");
        return;
      }
    } else if (state.step === 2) {
      if (!state.formData.age) {
        handleSetError("age", "Age is required");
        return;
      }
      if (!state.formData.gender) {
        handleSetError("gender", "Gender is required");
        return;
      }
    }
    dispatch({ type: "NEXT_STEP" });
  };

  const handlePreviousStep = () => {
    if (state.step === 1 || state.step === 3) {
      return;
    }
    dispatch({ type: "PREVIOUS_STEP" });
  };

  const handleSetError = (field, error) => {
    dispatch({ type: "SET_ERROR", field, error });
  };

  const handleResetForm = () => {
    dispatch({ type: "RESET_FORM" });
  };

  const handleResetErrors = () => {
    dispatch({ type: "RESET_ERRORS" });
  };

  return (
    <div>
      {state.step === 1 && (
        <form
          onSubmit={handleNextStep}
          onError={(e) => {
            e.preventDefault();
            handleSetError("name", "Name is required");
            handleSetError("email", "Email is required");
          }}
        >
          <h2>Step 1</h2>
          <div>
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              name="name"
              value={state.formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
            />
            {state.errors.name && <p>{state.errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              name="email"
              value={state.formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
            />
            {state.errors.email && <p>{state.errors.email}</p>}
          </div>
          <button type="button" onClick={handlePreviousStep}>
            Previous
          </button>
          <button type="submit">Next</button>
        </form>
      )}
      {state.step === 2 && (
        <form
          onSubmit={handleNextStep}
          onError={(e) => {
            e.preventDefault();
            handleSetError("age", "Age is required");
            handleSetError("gender", "Gender is required");
          }}
        >
          <h2>Step 2</h2>
          <div>
            <label htmlFor="age">Age:</label>
            <input
              type="number"
              name="age"
              value={state.formData.age}
              onChange={(e) => handleInputChange("age", e.target.value)}
            />
            {state.errors.age && <p>{state.errors.age}</p>}
          </div>
          <div>
            <label htmlFor="gender">Gender:</label>
            <input
              type="text"
              name="gender"
              value={state.formData.gender}
              onChange={(e) => handleInputChange("gender", e.target.value)}
            />
            {state.errors.gender && <p>{state.errors.gender}</p>}
          </div>
          <button type="button" onClick={handlePreviousStep}>
            Previous
          </button>
          <button type="submit">Next</button>
        </form>
      )}
      {state.step > 2 && (
        <div>
          <h3>Thank you for completing the form!</h3>
          <h6>User Data:</h6>
          <p>Name: {state.formData.name}</p>
          <p>Email: {state.formData.email}</p>
          <p>Age: {state.formData.age}</p>
          <p>Gender: {state.formData.gender}</p>
          <button type="button" onClick={handleResetForm}>
            Reset Form
          </button>
        </div>
      )}
    </div>
  );
};

export default MultiStepForm;
