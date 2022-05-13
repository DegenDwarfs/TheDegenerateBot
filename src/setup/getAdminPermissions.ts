import { ApplicationCommandPermissionData, Constants, Guild } from "discord.js";

export async function getAdminPermissions(guild: Guild): Promise<ApplicationCommandPermissionData[]> {
    const permissions: ApplicationCommandPermissionData[] = [
        {
            id: guild.roles.everyone.id,
            type: Constants.ApplicationCommandPermissionTypes.ROLE,
            permission: false
        },
        {
            id: guild.ownerId,
            type: Constants.ApplicationCommandPermissionTypes.USER,
            permission: true
        }
    ];
    const serverRoles = await guild.roles.fetch();
    serverRoles.forEach(role => {
        if (role.permissions.has("ADMINISTRATOR")) {
            permissions.push({
                id: role.id,
                type: Constants.ApplicationCommandPermissionTypes.ROLE,
                permission: true,
            });
        }
    });
    return permissions;
}