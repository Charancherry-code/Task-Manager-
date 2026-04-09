const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("../src/app");
const { clearTasks } = require("../src/store/taskStore");

test.beforeEach(() => {
  clearTasks();
});

test("POST /tasks creates task", async () => {
  const response = await request(app)
    .post("/tasks")
    .send({ title: "Write tests" })
    .expect(201);

  assert.equal(response.body.success, true);
  assert.equal(response.body.data.title, "Write tests");
  assert.equal(response.body.data.completed, false);
});

test("POST /tasks rejects empty title", async () => {
  const response = await request(app)
    .post("/tasks")
    .send({ title: "" })
    .expect(400);

  assert.equal(response.body.success, false);
  assert.match(response.body.error, /title/i);
});

test("PATCH /tasks/:id updates completed", async () => {
  const create = await request(app)
    .post("/tasks")
    .send({ title: "Ship feature" })
    .expect(201);

  const response = await request(app)
    .patch(`/tasks/${create.body.data.id}`)
    .send({ completed: true })
    .expect(200);

  assert.equal(response.body.success, true);
  assert.equal(response.body.data.completed, true);
});
