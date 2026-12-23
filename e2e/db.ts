import { execSync } from "node:child_process";

// Inner quotes escaped so the same string works in cmd.exe (Windows) and sh (CI).
const TRUNCATE = `"TRUNCATE \\"ReEntryNote\\", \\"Project\\", \\"Mode\\" CASCADE;"`;

// Empties the test database between tests.
// CI talks to its Postgres service with psql; locally it goes through the Docker container from docker-compose.yml.
export function resetDatabase() {
  if (process.env.CI) {
    execSync(`psql "${process.env.TEST_DATABASE_URL}" -q -c ${TRUNCATE}`);
  } else {
    execSync(`docker exec paper-lantern-db psql -U amber -d paper_lantern_test -q -c ${TRUNCATE}`);
  }
}
