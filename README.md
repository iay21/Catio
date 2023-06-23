[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-24ddc0f5d75046c5622901739e7c5dd533143b0c8e959d652212380cedb1ea36.svg)](https://classroom.github.com/a/uu0DCd-8)
# Computing 2 Coursework Submission.
**CID**: [02035025]

Hi Freddie:

There are a couple of known bugs that I wont be able to fix before the deadline:
- you cannot place the purple tiles (unless the row and column you are placing in are already full of other tile). this is because I use the modulus (6) function to check if tiles are the same colour, but unfortunatly the %6 of an empty tile (0) is hte same as the %6 of all the purple tiles as all the pruple tiles are mutilples of 6
- you cant place anything in the final row or collumn as the checks for adjacency will fail




This is the submission template for your Computing 2 Applications coursework submission.

## Checklist
### Install dependencies locally
This template relies on a a few packages from the Node Package Manager, npm.
To install them run the following commands in the terminal.
```properties
npm install
```
These won't be uploaded to your repository because of the `.gitignore`.
I'll run the same commands when I download your repos.

### Game Module – API
*You will produce an API specification, i.e. a list of function names and their signatures, for a Javascript module that represents the state of your game and the operations you can perform on it that advances the game or provides information.*

- [/] Include a `.js ` module file in `/web-app` containing the API using `jsdoc`.
- [/] Update `/jsdoc.json` to point to this module in `.source.include` (line 7)
- [/] Compile jsdoc using the run configuration `Generate Docs`
- [/] Check the generated docs have compiled correctly.

### Game Module – Implementation
*You will implement, in Javascript, the module you specified above. Such that your game can be simulated in code, e.g. in the debug console.*

- [/] The file above should be fully implemented.

### Unit Tests – Specification
*For the Game module API you have produced, write a set of unit tests descriptions that specify the expected behaviour of one aspect of your API, e.g. you might pick the win condition, or how the state changes when a move is made.*

- [/] Write unit test definitions in `/web-app/tests`.
- [/] Check the headings appear in the Testing sidebar.

### Unit Tests – Implementation
*Implement in code the unit tests specified above.*

- [/] Implement the tests above.

### Web Application
*Produce a web application that allows a user to interface with your game module.*

- Implement in `/web-app`
  - [/] `index.html`
  - [/] `default.css`
  - [/] `main.js`
  - [/] Any other files you need to include.

### Finally
- [ ] Push to GitHub.
- [ ] Sync the changes.
- [ ] Check submission on GitHub website.
