
import { Category, Question } from './types';

export const QUESTIONS: Record<Category, Question[]> = {
  [Category.JAVASCRIPT]: [
    { id: "js1", category: Category.JAVASCRIPT, text: "What is the result of '1' + 1 in JavaScript?", options: ["2", "'11'", "undefined", "NaN"], correctAnswerIndex: 1, explanation: "In JavaScript, the + operator with a string causes string concatenation." },
    { id: "js2", category: Category.JAVASCRIPT, text: "Which keyword is used to declare a block-scoped variable?", options: ["var", "define", "let", "global"], correctAnswerIndex: 2, explanation: "'let' and 'const' provide block scoping, unlike 'var'." },
    { id: "js3", category: Category.JAVASCRIPT, text: "What does 'typeof null' return?", options: ["'null'", "'undefined'", "'object'", "'boolean'"], correctAnswerIndex: 2, explanation: "This is a long-standing bug in JS where null is incorrectly identified as an object." },
    { id: "js4", category: Category.JAVASCRIPT, text: "Which method is used to add an element to the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], correctAnswerIndex: 0, explanation: "push() adds to the end; unshift() adds to the beginning." },
    { id: "js5", category: Category.JAVASCRIPT, text: "What is the result of '2' == 2?", options: ["true", "false", "undefined", "NaN"], correctAnswerIndex: 0, explanation: "Abstract equality (==) performs type coercion." }
  ],
  [Category.REACT]: [
    { id: "r1", category: Category.REACT, text: "Which hook is used to handle side effects?", options: ["useState", "useContext", "useEffect", "useReducer"], correctAnswerIndex: 2, explanation: "useEffect handles side effects like API calls or subscriptions." },
    { id: "r2", category: Category.REACT, text: "How do you pass data from parent to child?", options: ["State", "Props", "Context", "Hooks"], correctAnswerIndex: 1, explanation: "Props (properties) are used to pass data down the component tree." }
  ],
  [Category.ANGULAR]: [
    { id: "a1", category: Category.ANGULAR, text: "Which decorator defines a component?", options: ["@Injectable", "@Component", "@Directive", "@NgModule"], correctAnswerIndex: 1, explanation: "@Component marks a class as an Angular component." },
    { id: "a2", category: Category.ANGULAR, text: "What is the primary language for Angular?", options: ["JavaScript", "Python", "TypeScript", "Dart"], correctAnswerIndex: 2, explanation: "Angular is built with and primarily uses TypeScript." }
  ],
  [Category.HTML]: [
    { id: "h1", category: Category.HTML, text: "Which HTML5 element is used for drawing graphics via JavaScript?", options: ["<graphics>", "<draw>", "<canvas>", "<svg>"], correctAnswerIndex: 2, explanation: "The <canvas> element is used to draw graphics on the fly via scripting." },
    { id: "h2", category: Category.HTML, text: "What does the 'alt' attribute in an <img> tag provide?", options: ["Image size", "Alternative text for accessibility", "Image filter", "A link to another image"], correctAnswerIndex: 1, explanation: "Alt text is crucial for screen readers and SEO when images can't be displayed." },
    { id: "h3", category: Category.HTML, text: "Which tag is used to create a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], correctAnswerIndex: 1, explanation: "The <a> (anchor) tag defines a hyperlink." },
    { id: "h4", category: Category.HTML, text: "What is the purpose of the <head> element?", options: ["To display the main title", "To contain metadata and links to styles/scripts", "To define the footer", "To show navigation"], correctAnswerIndex: 1, explanation: "The <head> element is a container for metadata about the HTML document." },
    { id: "h5", category: Category.HTML, text: "Which attribute is used to uniquely identify an element?", options: ["class", "id", "name", "tag"], correctAnswerIndex: 1, explanation: "The 'id' attribute must be unique within a page." }
  ],
  [Category.CSS]: [
    { id: "c1", category: Category.CSS, text: "Which property is used to change the background color?", options: ["color", "bg-color", "background-color", "fill"], correctAnswerIndex: 2, explanation: "background-color sets the background color of an element." },
    { id: "c2", category: Category.CSS, text: "How do you select an element with the class name 'header'?", options: ["#header", "header", ".header", "*header"], correctAnswerIndex: 2, explanation: "Class selectors in CSS start with a dot (.)." },
    { id: "c3", category: Category.CSS, text: "What does 'Z-index' control?", options: ["Font size", "Horizontal alignment", "Stacking order of elements", "Zoom level"], correctAnswerIndex: 2, explanation: "Z-index specifies the stack order of an element along the z-axis." },
    { id: "c4", category: Category.CSS, text: "Which CSS display value makes an element a flexible container?", options: ["block", "inline", "flex", "grid"], correctAnswerIndex: 2, explanation: "display: flex enables Flexbox layout for its children." },
    { id: "c5", category: Category.CSS, text: "What is the CSS box model composed of?", options: ["Margin, Border, Padding, Content", "Header, Body, Footer", "Left, Right, Top, Bottom", "Width, Height, Depth"], correctAnswerIndex: 0, explanation: "The box model includes the actual content plus padding, border, and margin." }
  ]
};
