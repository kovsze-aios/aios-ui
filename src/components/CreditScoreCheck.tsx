import { FormEvent, useState } from 'react';

interface Verdict {
  approved: boolean;
  message: string;
}

function evaluate(score: number): Verdict {
  if (score >= 700) {
    return { approved: true, message: 'Excellent — you are pre-qualified.' };
  }
  if (score >= 640) {
    return { approved: true, message: 'Approved — standard rates apply.' };
  }
  return {
    approved: false,
    message: 'Below threshold — consider improving your score before applying.',
  };
}

export default function CreditScoreCheck() {
  const [fullName, setFullName] = useState('');
  const [creditScore, setCreditScore] = useState('');
  const [annualIncome, setAnnualIncome] = useState('');
  const [verdict, setVerdict] = useState<Verdict | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setVerdict(evaluate(Number(creditScore)));
  };

  return (
    <section className="credit-check">
      <h1>Credit Score Check</h1>
      <form className="credit-form" onSubmit={handleSubmit}>
        <label>
          Full name
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </label>
        <label>
          Credit score
          <input
            type="number"
            min={300}
            max={850}
            value={creditScore}
            onChange={(e) => setCreditScore(e.target.value)}
            required
          />
        </label>
        <label>
          Annual income
          <input
            type="number"
            min={0}
            value={annualIncome}
            onChange={(e) => setAnnualIncome(e.target.value)}
            required
          />
        </label>
        <button type="submit">Check eligibility</button>
      </form>

      {verdict && (
        <div className={verdict.approved ? 'credit-result approved' : 'credit-result denied'}>
          {verdict.message}
        </div>
      )}
    </section>
  );
}
