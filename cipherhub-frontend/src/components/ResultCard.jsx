// src/components/ResultCard.jsx

function ResultCard({ label, value, color, onCopy }) {
  return (
    <div className={`mt-4 p-4 rounded-xl bg-${color}-100 text-${color}-800`}>
      <div className="flex justify-between items-center">
        <span>
          {label}: <strong>{value}</strong>
        </span>
        <button
          onClick={() => onCopy(value)}
          className={`ml-2 text-sm bg-${color}-300 text-${color}-800 px-2 py-1 rounded-lg`}
        >
          Copy
        </button>
      </div>
    </div>
  );
}

export default ResultCard;



// const ResultCard = ({ result }) => {
//   const handleCopy = () => {
//     navigator.clipboard.writeText(result);
//     alert("Copied to clipboard!");
//   };

//   return (
//     <div className="bg-green-100 p-4 mt-4 rounded-xl shadow">
//       <h2 className="text-lg font-semibold">Encrypted Text:</h2>
//       <p className="mt-2 text-green-700">{result}</p>
//       <button
//         onClick={handleCopy}
//         className="mt-2 bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600"
//       >
//         Copy
//       </button>
//     </div>
//   );
// };

// export default ResultCard;

