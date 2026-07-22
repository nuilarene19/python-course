/* Course registry — must load before content files and app.js */
window.COURSE = {
  modules: [],
  solutions: {},
  register(module) {
    this.modules.push(module);
    this.modules.sort((a, b) => a.num - b.num);
  },
  addSolutions(map) {
    Object.assign(this.solutions, map);
  },
  getModule(id) {
    return this.modules.find(m => m.id === id);
  },
  allExercises() {
    return this.modules.flatMap(m => m.exercises.map(ex => ({ ...ex, moduleId: m.id, moduleTitle: m.title, moduleNum: m.num })));
  }
};
