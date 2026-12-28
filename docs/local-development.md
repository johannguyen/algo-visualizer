# Local development and releases

Run `sh scripts/run-local.sh` and open <http://127.0.0.1:8080>. Use `PORT=8081` to change the local port. Run `sh scripts/smoke-container.sh` against the running container to verify assets over HTTP.

GitHub Actions builds the Docker image and runs the HTTP smoke test on pull requests and the default branch. The smoke test is not a replacement for end-to-end UI or feature tests.

No hosted deployment target is configured. The normal workflow does not publish an image or change any hosting. Use **Package container (manual)** only after release approval to export an image from the default branch for a later explicit deployment.
