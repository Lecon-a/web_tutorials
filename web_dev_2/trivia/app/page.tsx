"use client";
// useState hook to manage state from react
import React, { useState } from "react";
import Profile from "./pages/App";
import LoginPage from "./auth/LoginPage";


function page() {

  // Variable to hold the content to be rendered
  let content;
  const [ isLoggedIn, setIsLoggedIn ] = useState<Boolean>(false);


  if (isLoggedIn) {
    content = <Profile />;
  } else {
    content = <LoginPage setIsLoggedIn={setIsLoggedIn} />;
  }

  return (
    <>
      {content}
    </>
  );
}

export default page;
