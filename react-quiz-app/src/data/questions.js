export const QUESTION_TIME_SECONDS = 30;

export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    category: 'React',
    question: 'Which hook is used to perform side effects such as timers or data fetching in a React function component?',
    options: ['useMemo', 'useEffect', 'useCallback', 'useRef'],
    correctIndex: 1,
    explanation: 'useEffect runs after render and lets you synchronize with external systems, timers, or subscriptions.'
  },
  {
    id: 'q2',
    category: 'JavaScript',
    question: 'What does Array.prototype.map() return when called on an array of 5 elements?',
    options: [
      'A single accumulated value',
      'The same array mutated in place',
      'A new array of length 5',
      'An iterator object'
    ],
    correctIndex: 2,
    explanation: 'map() creates and returns a new array of the same length with each element transformed by the callback.'
  },
  {
    id: 'q3',
    category: 'HTML & Accessibility',
    question: 'Which attribute should be paired with a <label> element to explicitly associate it with a form <input>?',
    options: ['name', 'for (htmlFor in JSX)', 'aria-label', 'title'],
    correctIndex: 1,
    explanation: 'Using for (htmlFor in React JSX) matching the input id links the label to the control for screen readers and click focus.'
  },
  {
    id: 'q4',
    category: 'CSS',
    question: 'Which CSS Grid property defines the space between rows and columns without affecting outer edges?',
    options: ['padding', 'margin', 'gap', 'border-spacing'],
    correctIndex: 2,
    explanation: 'The gap property sets the gutters between grid or flex items without adding outer spacing.'
  },
  {
    id: 'q5',
    category: 'React',
    question: 'Why should list items in React use a stable unique key instead of an array index when items can be reordered?',
    options: [
      'Keys make CSS selectors faster',
      'React uses keys to match elements across renders and preserve component state',
      'Array indexes are invalid in JSX',
      'Keys automatically sort the list'
    ],
    correctIndex: 1,
    explanation: 'Stable keys allow React reconciliation to track each item identity across insertions, deletions, and reorders.'
  },
  {
    id: 'q6',
    category: 'JavaScript',
    question: 'Which statement accurately describes const in JavaScript?',
    options: [
      'Objects declared with const are deeply immutable',
      'The variable binding cannot be reassigned, though object properties can still be mutated',
      'const variables are hoisted with an initial value of undefined',
      'const can only store primitive values'
    ],
    correctIndex: 1,
    explanation: 'const prevents reassignment of the variable identifier, while properties of a referenced object remain mutable.'
  },
  {
    id: 'q7',
    category: 'React',
    question: 'What is the purpose of returning a cleanup function from useEffect?',
    options: [
      'To force an immediate re-render',
      'To cancel timers, subscriptions, or listeners before the next effect or unmount',
      'To reset all component state to initial values',
      'To memoize the effect callback'
    ],
    correctIndex: 1,
    explanation: 'React runs the cleanup function before re-running the effect and when the component unmounts, preventing memory leaks.'
  },
  {
    id: 'q8',
    category: 'Web APIs',
    question: 'Which method converts a JavaScript value into a JSON string for storage in localStorage?',
    options: ['JSON.parse()', 'JSON.stringify()', 'Object.toJSON()', 'String.fromJSON()'],
    correctIndex: 1,
    explanation: 'localStorage stores strings only, so JSON.stringify() serializes objects/arrays before saving.'
  },
  {
    id: 'q9',
    category: 'CSS',
    question: 'Which CSS unit scales relative to the root (<html>) element font size?',
    options: ['em', 'rem', 'vh', 'ch'],
    correctIndex: 1,
    explanation: 'rem stands for root em and always references the font-size of the root html element.'
  },
  {
    id: 'q10',
    category: 'React',
    question: 'When updating state based on the previous state value, what is the safest pattern in React?',
    options: [
      'Mutate the state variable directly and call setState',
      'Pass an updater function like setCount((prev) => prev + 1)',
      'Read the DOM value before calling setState',
      'Wrap setState in setTimeout'
    ],
    correctIndex: 1,
    explanation: 'Functional state updates receive the latest pending state, avoiding stale closure bugs when updates are batched.'
  },
  {
    id: 'q11',
    category: 'JavaScript',
    question: 'What is the result of [1, 2, 3].filter((n) => n > 1) in JavaScript?',
    options: ['[1, 2, 3]', '[2, 3]', 'true', '2'],
    correctIndex: 1,
    explanation: 'filter() returns a new array containing only the elements for which the predicate returns truthy.'
  },
  {
    id: 'q12',
    category: 'HTML & Accessibility',
    question: 'Which HTML element is most semantically appropriate for a clickable action that submits or triggers UI behavior without navigating?',
    options: ['<div role="text">', '<span>', '<button type="button">', '<a> without href'],
    correctIndex: 2,
    explanation: 'A native <button> provides built-in keyboard activation (Enter/Space), focusability, and screen-reader semantics.'
  }
];
