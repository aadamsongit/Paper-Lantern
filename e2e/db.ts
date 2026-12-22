import { execSync } from "node:child_process";

// Empties the test database between tests (Docker Postgres from docker-compose.yml).
export function resetDatabase() {
  execSync(
    `docker exec paper-lantern-db psql -U amber -d paper_lantern_test -q -c "TRUNCATE \\"ReEntryNote\\", \\"Project\\", \\"Mode\\" CASCADE;"`,
  );
}
