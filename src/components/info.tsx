//import React from "react";

function Info({ name, email, phone, countryNName, linkedinUrl, gitHubUrl, otherInfoTxt }: { name: string; email: string; phone: string; countryNName: string; linkedinUrl: string; gitHubUrl: string; otherInfoTxt: string }) {
    
  return (
    <div className="info">
      <h1>Name: {name}</h1>
      <h2>Email: {email}</h2>
      <h3>Phone: {phone}</h3>
      <h3>country: {countryNName}</h3>
      <h3>LinkedIn URL: <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">{linkedinUrl}</a></h3>
      <h3>GitHub URL: <a href={gitHubUrl} target="_blank" rel="noopener noreferrer">{gitHubUrl}</a></h3>
      <h3>Other Info: {otherInfoTxt}</h3>
    </div>
  );
}

export default Info;    