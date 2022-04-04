# TheDegenerateBot
The last discord bot you will ever need.

## Hosting & Deployment
What should exist on the cloud server instance:
1. A database, likely in form of a single file sitting in the file system.
2. The actual bot, wrapped inside its own Docker container and with access to said database.

How do these things get there? Via Github actions. They will trigger:
1. The building of the Docker images.
2. The pushing and holding these images in the Github registry.
3. The refreshing of the old Docker container by stopping it, pulling the new one and letting the new one run.

What is needed for that:
1. Most likely some SSH access to the cloud machine where the bot should run
2. Some config of the cloud machine, i guess?
3. This means especially somehow wiring the DB up, so that the Bot can access it from within the container.
