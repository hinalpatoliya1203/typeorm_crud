import { useState } from "react";

type user = {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  age: string;
  isActive: string;
};

type form = {
  firstname: string;
  lastname: string;
  email: string;
  age: string;
  isActive: string;
};

function App() {
  const [array, setarray] = useState<user[]>([]);
  const [show, setshow] = useState(false);
  const [isedit, setisedit] = useState<number | null>(null);
  const [form, setform] = useState<form>({
    firstname: "",
    lastname: "",
    email: "",
    age: "",
    isActive: "",
  });

  const handlechange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const addstudent = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = await fetch("http://localhost:5000/users", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstname: form.firstname,
        lastname: form.lastname,
        email: form.email,
        age: form.age,
        isActive: form.isActive,
      }),
    });
    const actual = await result.json();
    setarray([...array, actual]);
  };

  const deletestudent = async (id: number) => {
    await fetch(`http://localhost:5000/users/${id}`, {
      method: "delete",
    });

    setarray(array.filter((user) => user.id !== id));
  };

  const opendialog = async (user: user) => {
    setisedit(user.id);
    setform({
      firstname: user.firstname,
      lastname: user.lastname,
      email: user.email,
      age: user.age,
      isActive: user.isActive,
    });
    setshow(true);
  };

  const updatestudent = async () => {
    if (isedit === null) {
      return;
    }

    const updatedata = await fetch(`http://localhost:5000/users/${isedit}`, {
      method: "patch",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstname: form.firstname,
        lastname: form.lastname,
        email: form.email,
        age: form.age,
        isActive: form.isActive,
      }),
    });
    const result = await updatedata.json();
    setarray(array.map((user) => (user.id === isedit ? result : user)));
  };

  return (
    <>
      <form onSubmit={addstudent}>
        <input
          type="text"
          name="firstname"
          placeholder="Enter firstname"
          value={form.firstname}
          onChange={handlechange}
        ></input>
        <br></br> <br></br>
        <input
          type="text"
          name="lastname"
          placeholder="Enter lastname"
          value={form.lastname}
          onChange={handlechange}
        ></input>
        <br></br> <br></br>
        <input
          type="text"
          name="email"
          placeholder="Enter email"
          onChange={handlechange}
          value={form.email}
        ></input>
        <br></br> <br></br>
        <input
          type="text"
          name="age"
          placeholder="Enter age"
          onChange={handlechange}
          value={form.age}
        ></input>
        <br></br> <br></br>
        <select
          name="isActive"
          id="active"
          value={form.isActive}
          onChange={handlechange}
        >
          <option>true</option>
          <option>false</option>
        </select>
        <br></br> <br></br>
        <button type="submit">Submit</button>
      </form>

      <ul>
        {array.map((user) => (
          <li key={user.id}>
            {user.firstname}
            {user.lastname}
            {user.email}
            {user.age}
            {user.isActive}
            <button type="button" onClick={() => deletestudent(user.id)}>
              Delete
            </button>
            <button type="button" onClick={() => opendialog(user)}>
              Edit
            </button>
          </li>
        ))}
      </ul>
      {show && (
        <>
          <input
            type="text"
            name="firstname"
            placeholder="Enter firstname"
            value={form.firstname}
            onChange={handlechange}
          ></input>
          <br></br>
          <input
            type="text"
            name="lastname"
            placeholder="Enter lastname"
            value={form.lastname}
            onChange={handlechange}
          ></input>
          <br></br>
          <input
            type="text"
            name="email"
            placeholder="Enter email"
            onChange={handlechange}
            value={form.email}
          ></input>
          <br></br>
          <input
            type="text"
            name="age"
            placeholder="Enter age"
            onChange={handlechange}
            value={form.age}
          ></input>
          <br></br>
          <select
            name="isActive"
            id="active"
            value={form.isActive}
            onChange={handlechange}
          >
            <option>true</option>
            <option>false</option>
          </select>
          <br></br>
          <button type="button" onClick={updatestudent}>
            Update
          </button>
          <button type="button" onClick={() => setshow(false)}>
            Cancel
          </button>
        </>
      )}
    </>
  );
}

export default App;
