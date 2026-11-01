export default class Question {
  question: string;
  answers: { [key: string]: string | Question };

  constructor(question: string, answers: { [key: string]: string | Question }) {
    this.question = question;
    this.answers = answers;
  }
}
