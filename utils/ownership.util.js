function checkOwnership({ resource, userId, resourceName = "Resource" }) {
    if (!resource) {
        return { status: 404, message: `${resourceName} not found` };
    }
    if (!resource.user || resource.user._id.toString() !== userId.toString()) {
        return { status: 403, message: `You are not allowed to modify this ${resourceName.toLowerCase()}` };
    }
    return null;
}

module.exports = checkOwnership;
