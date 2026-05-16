// src/App.jsx

import { useState } from "react";
import axios from "axios";
import ResultCard from "./components/ResultCard";

function App() {
  const [text, setText] = useState("");
  const [cipherType, setCipherType] = useState("caesar");
  const [encryptText, setEncryptText] = useState("");
  const [decryptedText, setDecryptedText] = useState("");

  const handleEncrypt = async () => {
    try {
      const response = await axios.post("http://localhost:8080/encrypt", {
        text: text.trim(),
        type: cipherType,
      });
      setEncryptText(response.data.encryptedText);
      setDecryptedText("");
    } catch (error) {
      console.error("Error encrypting:", error);
      setEncryptText("Error occurred");
    }
  };

  const handleDecrypt = async () => {
    try {
      const response = await axios.post("http://localhost:8080/decrypt", {
        text: text.trim(),
        type: cipherType,
      });
      setDecryptedText(response.data.encryptedText);
      setEncryptText("");
    } catch (error) {
      console.error("Error decrypting:", error);
      setDecryptedText("Error occurred");
    }
  };

  const handleCopy = (value) => {
    navigator.clipboard.writeText(value);
    alert("Copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">🔐 cipherhub</h1>

        <input
          type="text"
          placeholder="Enter text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full p-2 border rounded-xl mb-4"
        />

        <select
          value={cipherType}
          onChange={(e) => setCipherType(e.target.value)}
          className="w-full p-2 border rounded-xl mb-4"
        >
          <option value="caesar">Caesar Cipher</option>
          <option value="base64">Base64</option>
        </select>

        <div className="flex justify-between gap-2">
          <button
            onClick={handleEncrypt}
            className="px-4 py-2 bg-green-500 text-white rounded-xl"
          >
            Encrypt
          </button>
          <button
            onClick={handleDecrypt}
            className="px-4 py-2 bg-purple-500 text-white rounded-xl"
          >
            Decrypt
          </button>
        </div>

        {encryptText && (
          <ResultCard
            label="Encrypted Result"
            value={encryptText}
            color="green"
            onCopy={handleCopy}
          />
        )}

        {decryptedText && (
          <ResultCard
            label="Decrypted Result"
            value={decryptedText}
            color="blue"
            onCopy={handleCopy}
          />
        )}
      </div>
    </div>
  );
}

export default App;


// import { useState } from "react";
// import axios from "axios";

// function App() {
//   const [text, setText] = useState("");
//   const [type, setType] = useState("caesar"); // default cipher type
//   const [encryptText, setEncryptText] = useState("");
//   const [decryptedText, setDecryptedText] = useState("");
//   const [copyMessage, setCopyMessage] = useState(""); // feedback after copy

//   const handleEncrypt = async () => {
//     try {
//       const response = await axios.post("http://localhost:8080/encrypt", {
//         text: text.trim(),
//         type,
//       });
//       setEncryptText(response.data.encryptedText);
//       setDecryptedText("");
//     } catch (error) {
//       console.error("Error encrypting:", error);
//       setEncryptText("Error occurred");
//     }
//   };

//   const handleDecrypt = async () => {
//     try {
//       const response = await axios.post("http://localhost:8080/decrypt", {
//         text: text.trim(),
//         type,
//       });
//       setDecryptedText(response.data.encryptedText);
//       setEncryptText("");
//     } catch (error) {
//       console.error("Error decrypting:", error);
//       setDecryptedText("Error occurred");
//     }
//   };

//   const handleCopy = (value) => {
//     navigator.clipboard.writeText(value);
//     setCopyMessage("Copied!");
//     setTimeout(() => setCopyMessage(""), 2000); // clear after 2s
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
//       <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
//         <h1 className="text-2xl font-bold mb-4 text-center">🔐 cipherhub</h1>

//         <input
//           type="text"
//           placeholder="Enter text"
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//           className="w-full p-2 border rounded-xl mb-4"
//         />

//         <select
//           value={type}
//           onChange={(e) => setType(e.target.value)}
//           className="w-full p-2 border rounded-xl mb-4"
//         >
//           <option value="caesar">Caesar Cipher</option>
//           <option value="base64">Base64</option>
//         </select>

//         <div className="flex justify-between gap-2">
//           <button
//             onClick={handleEncrypt}
//             className="px-4 py-2 bg-green-500 text-white rounded-xl"
//           >
//             Encrypt
//           </button>
//           <button
//             onClick={handleDecrypt}
//             className="px-4 py-2 bg-purple-500 text-white rounded-xl"
//           >
//             Decrypt
//           </button>
//         </div>

//         {encryptText && (
//           <div className="mt-4 p-4 bg-green-100 text-green-800 rounded-xl">
//             <div className="flex justify-between items-center">
//               <span>Encrypted Result: <strong>{encryptText}</strong></span>
//               <button
//                 onClick={() => handleCopy(encryptText)}
//                 className="ml-2 text-sm bg-green-300 text-green-800 px-2 py-1 rounded-lg"
//               >
//                 Copy
//               </button>
//             </div>
//           </div>
//         )}

//         {decryptedText && (
//           <div className="mt-4 p-4 bg-blue-100 text-blue-800 rounded-xl">
//             <div className="flex justify-between items-center">
//               <span>Decrypted Result: <strong>{decryptedText}</strong></span>
//               <button
//                 onClick={() => handleCopy(decryptedText)}
//                 className="ml-2 text-sm bg-blue-300 text-blue-800 px-2 py-1 rounded-lg"
//               >
//                 Copy
//               </button>
//             </div>
//           </div>
//         )}

//         {copyMessage && (
//           <div className="text-center mt-2 text-sm text-gray-600">
//             ✅ {copyMessage}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;





