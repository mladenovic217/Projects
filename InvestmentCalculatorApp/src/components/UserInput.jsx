export default function UserInput({ onChange, userInput }) {
  const labelStyle = "block mb-1 font-roboto text-[0.9rem] font-bold uppercase";
  const inputStyle = "w-full p-2 border border-[#76c0ae] rounded bg-transparent text-[#c2e9e0] text-[1.3rem]";

  return (
    <section className="p-4 max-w-[30rem] my-8 mx-auto rounded-md bg-gradient-to-b from-[#307e6c] to-[#2b996d] ">
      <div className="flex justify-evenly gap-6 mb-4">
        <p className="flex-1">
          <label className={labelStyle}>Initial Investment</label>
          <input className={inputStyle} type="number" required value={userInput.initialInvestment}
            onChange={(e) => onChange("initialInvestment", e.target.value)} />
        </p>
        <p className="flex-1">
          <label className={labelStyle}>Annual Investment</label>
          <input className={inputStyle} type="number" required value={userInput.annualInvestment}
            onChange={(e) => onChange("annualInvestment", e.target.value)} />
        </p>
      </div>
      <div className="flex justify-evenly gap-6">
        <p className="flex-1">
          <label className={labelStyle}>Expected Return</label>
          <input className={inputStyle} type="number" required value={userInput.expectedReturn}
            onChange={(e) => onChange("expectedReturn", e.target.value)} />
        </p>
        <p className="flex-1">
          <label className={labelStyle}>Duration</label>
          <input className={inputStyle} type="number" required value={userInput.duration}
            onChange={(e) => onChange("duration", e.target.value)} />
        </p>
      </div>
    </section>
  );
}