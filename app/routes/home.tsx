import { majors, minors } from '../../deck.json';
const flatDeckOptions: String[] = majors.concat(minors.cups, minors.pentacles, minors.swords, minors.wands);

export function meta() {
  return [
    { title: "Tarot Reader" },
    { name: "description", content: "Welcome to your Tarot Reading!" },
  ];
}
function handleSubmit(e: React.SubmitEvent) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);
  const card1: number = Number(formData.get('card1'));
  const card2: number = Number(formData.get('card2'));
  const card3: number = Number(formData.get('card3'));
  const card4: number = Number(formData.get('card4'));
  const card5: number = Number(formData.get('card5'));
  alert(`
    Your present is card id ${card1 + ': ' + flatDeckOptions[card1]}\n
    Your past is card id ${card2 + ': ' + flatDeckOptions[card2]}\n
    Your future is card id ${card3 + ': ' + flatDeckOptions[card3]}\n
    Your cause is card id ${card4 + ': ' + flatDeckOptions[card4]}\n
    Your alternate future is card id ${card5 + ': ' + flatDeckOptions[card5]}\n
  `);
}

export default function Home() {

  return (<div>
    <h1>Welcome to your Tarot Reading!</h1>
    <h3>Five Card Reading</h3>

    <form onSubmit={handleSubmit}>
      <label htmlFor="card1">Card 1: Present</label>
      <select name="card1" id="card1">
        {flatDeckOptions.map((card, i) => {
          return <option value={i}>{card}</option>
        })}
      </select>
      <br></br>
      <label htmlFor="card2">Card 2: Past</label>
      <select name="card2" id="card2">
        {flatDeckOptions.map((card, i) => {
          return <option value={i}>{card}</option>
        })}
      </select>
      <br></br>
      <label htmlFor="card3">Card 3: Future</label>
      <select name="card3" id="card3">
        {flatDeckOptions.map((card, i) => {
          return <option value={i}>{card}</option>
        })}
      </select>
      <br></br>
      <label htmlFor="card4">Card 4: Cause</label>
      <select name="card4" id="card4">
        {flatDeckOptions.map((card, i) => {
          return <option value={i}>{card}</option>
        })}
      </select>
      <br></br>
      <label htmlFor="card5">Card 5: Alternate Future</label>
      <select name="card5" id="card5">
        {flatDeckOptions.map((card, i) => {
          return <option value={i}>{card}</option>
        })}
      </select>
      <br></br>
      <button type="submit">Submit</button>
    </form>
  </div>);
}
