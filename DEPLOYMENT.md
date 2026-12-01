# BizPath production deployment

Every push to `main` runs the **Deploy BizPath** GitHub Actions workflow. It also supports manual runs from the Actions tab. Production is hosted on Hostinger at `https://bizpath.org`, and the frontend uses the same origin for `/api`.

The workflow installs Laravel's locked dependencies under PHP 8.5 and runs the test suite. It packages the tracked `frontend/dist` bundle for the current checkout. When the frontend source and npm lockfile are restored, it runs `npm ci` and `npm run build` instead. Commit an updated bundle for frontend changes while the repository only contains the built site.

## Production data and migrations

The deployment stages the new release over SSH, installs its production dependencies, backs up the live SQLite database, and runs `php artisan migrate --force`. Add schema changes as Laravel migrations under `backend/database/migrations`. Keep migrations compatible with the preceding release because it continues serving requests while migrations run. Deploy destructive schema changes separately after the application no longer uses the old schema.

The server keeps the production environment, SQLite database, and storage under `~/domains/bizpath.org/.codex-bizpath-production/app`. Releases share those paths. The pipeline does not run seeders. SQLite snapshots are under `backups/` in the same production directory.

If the post-deployment checks fail, the workflow restores the previous web root and reports the failed deployment. Applied migrations remain in place. Review the workflow log and database snapshot before manual database recovery. Restoring a snapshot can lose writes made after that backup.

## SSH setup

The GitHub repository secret `HOSTINGER_SSH_KEY` contains a dedicated deploy key. The matching public key on Hostinger is restricted to `receive.sh`, installed at `~/domains/bizpath.org/.codex-bizpath-production/receive.sh`. This entry point serializes releases and receives the deployment package. If that script changes, update its installed copy over the administrative SSH connection. The workflow uses the host key pinned in `deploy/known_hosts`.
