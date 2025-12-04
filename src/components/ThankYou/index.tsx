import React from "react"

type ThankYouProp = {
  children: any;
}
function ThankYou({ children }: ThankYouProp) {
  return (
  <div className="d-flex justify-content-center align-items-center vh-100 text-center">
    <div>
      <h1>😁</h1>
      <h2>{children}</h2>
    </div>
  </div>
  )
}

export { ThankYou }