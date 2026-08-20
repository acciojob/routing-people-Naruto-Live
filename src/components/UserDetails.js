import React, { useEffect, useState } from "react";
import {
  useParams,
  Link
} from "react-router-dom";

function UserDetails() {

  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    setLoading(true);
    setUser(null);

    fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`
    )
      .then((response) => response.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });

  }, [id]);

  if (loading) {
    return (
      <div>
        Loading...
      </div>
    );
  }

  if (!user) {
    return (
      <div>
        User not found
      </div>
    );
  }

  return (
    <div>

      <h1>{user.name}</h1>

      <p>
        Name: {user.name}
      </p>

      <p>
        Username: {user.username}
      </p>

      <p>
        Email: {user.email}
      </p>

      <p>
        Phone: {user.phone}
      </p>

      <p>
        Website: {user.website}
      </p>

      <Link to="/">
        Back
      </Link>

    </div>
  );
}

export default UserDetails;