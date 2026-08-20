import React from "react";
import {
  BrowserRouter,
  Switch,
  Route
} from "react-router-dom";

import UserList from "./UserList";
import UserDetails from "./UserDetails";

function App() {
  return (
    <BrowserRouter>

      <Switch>

        <Route exact path="/">
          <UserList />
        </Route>

        <Route path="/users/:id">
          <UserDetails />
        </Route>

      </Switch>

    </BrowserRouter>
  );
}

export default App;