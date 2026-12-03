import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::index
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:18
 * @route '/admin/project-assignments'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/project-assignments',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::index
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:18
 * @route '/admin/project-assignments'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::index
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:18
 * @route '/admin/project-assignments'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::index
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:18
 * @route '/admin/project-assignments'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::index
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:18
 * @route '/admin/project-assignments'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::index
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:18
 * @route '/admin/project-assignments'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::index
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:18
 * @route '/admin/project-assignments'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::store
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:57
 * @route '/admin/project-assignments'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/project-assignments',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::store
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:57
 * @route '/admin/project-assignments'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::store
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:57
 * @route '/admin/project-assignments'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::store
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:57
 * @route '/admin/project-assignments'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::store
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:57
 * @route '/admin/project-assignments'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::update
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:71
 * @route '/admin/project-assignments/{projectAssignment}'
 */
export const update = (args: { projectAssignment: number | { id: number } } | [projectAssignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/admin/project-assignments/{projectAssignment}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::update
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:71
 * @route '/admin/project-assignments/{projectAssignment}'
 */
update.url = (args: { projectAssignment: number | { id: number } } | [projectAssignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { projectAssignment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { projectAssignment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    projectAssignment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        projectAssignment: typeof args.projectAssignment === 'object'
                ? args.projectAssignment.id
                : args.projectAssignment,
                }

    return update.definition.url
            .replace('{projectAssignment}', parsedArgs.projectAssignment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::update
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:71
 * @route '/admin/project-assignments/{projectAssignment}'
 */
update.patch = (args: { projectAssignment: number | { id: number } } | [projectAssignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::update
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:71
 * @route '/admin/project-assignments/{projectAssignment}'
 */
    const updateForm = (args: { projectAssignment: number | { id: number } } | [projectAssignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::update
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:71
 * @route '/admin/project-assignments/{projectAssignment}'
 */
        updateForm.patch = (args: { projectAssignment: number | { id: number } } | [projectAssignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::destroy
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:82
 * @route '/admin/project-assignments/{projectAssignment}'
 */
export const destroy = (args: { projectAssignment: number | { id: number } } | [projectAssignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/project-assignments/{projectAssignment}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::destroy
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:82
 * @route '/admin/project-assignments/{projectAssignment}'
 */
destroy.url = (args: { projectAssignment: number | { id: number } } | [projectAssignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { projectAssignment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { projectAssignment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    projectAssignment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        projectAssignment: typeof args.projectAssignment === 'object'
                ? args.projectAssignment.id
                : args.projectAssignment,
                }

    return destroy.definition.url
            .replace('{projectAssignment}', parsedArgs.projectAssignment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::destroy
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:82
 * @route '/admin/project-assignments/{projectAssignment}'
 */
destroy.delete = (args: { projectAssignment: number | { id: number } } | [projectAssignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::destroy
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:82
 * @route '/admin/project-assignments/{projectAssignment}'
 */
    const destroyForm = (args: { projectAssignment: number | { id: number } } | [projectAssignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::destroy
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:82
 * @route '/admin/project-assignments/{projectAssignment}'
 */
        destroyForm.delete = (args: { projectAssignment: number | { id: number } } | [projectAssignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const projectAssignments = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default projectAssignments