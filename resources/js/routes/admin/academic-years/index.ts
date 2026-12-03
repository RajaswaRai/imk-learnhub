import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\AcademicYearController::index
 * @see app/Http/Controllers/Admin/AcademicYearController.php:17
 * @route '/admin/academic-years'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/academic-years',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\AcademicYearController::index
 * @see app/Http/Controllers/Admin/AcademicYearController.php:17
 * @route '/admin/academic-years'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AcademicYearController::index
 * @see app/Http/Controllers/Admin/AcademicYearController.php:17
 * @route '/admin/academic-years'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\AcademicYearController::index
 * @see app/Http/Controllers/Admin/AcademicYearController.php:17
 * @route '/admin/academic-years'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\AcademicYearController::index
 * @see app/Http/Controllers/Admin/AcademicYearController.php:17
 * @route '/admin/academic-years'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\AcademicYearController::index
 * @see app/Http/Controllers/Admin/AcademicYearController.php:17
 * @route '/admin/academic-years'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\AcademicYearController::index
 * @see app/Http/Controllers/Admin/AcademicYearController.php:17
 * @route '/admin/academic-years'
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
* @see \App\Http\Controllers\Admin\AcademicYearController::store
 * @see app/Http/Controllers/Admin/AcademicYearController.php:61
 * @route '/admin/academic-years'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/academic-years',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\AcademicYearController::store
 * @see app/Http/Controllers/Admin/AcademicYearController.php:61
 * @route '/admin/academic-years'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AcademicYearController::store
 * @see app/Http/Controllers/Admin/AcademicYearController.php:61
 * @route '/admin/academic-years'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\AcademicYearController::store
 * @see app/Http/Controllers/Admin/AcademicYearController.php:61
 * @route '/admin/academic-years'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\AcademicYearController::store
 * @see app/Http/Controllers/Admin/AcademicYearController.php:61
 * @route '/admin/academic-years'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\AcademicYearController::update
 * @see app/Http/Controllers/Admin/AcademicYearController.php:77
 * @route '/admin/academic-years/{academicYear}'
 */
export const update = (args: { academicYear: number | { id: number } } | [academicYear: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/admin/academic-years/{academicYear}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Admin\AcademicYearController::update
 * @see app/Http/Controllers/Admin/AcademicYearController.php:77
 * @route '/admin/academic-years/{academicYear}'
 */
update.url = (args: { academicYear: number | { id: number } } | [academicYear: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { academicYear: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { academicYear: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    academicYear: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        academicYear: typeof args.academicYear === 'object'
                ? args.academicYear.id
                : args.academicYear,
                }

    return update.definition.url
            .replace('{academicYear}', parsedArgs.academicYear.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AcademicYearController::update
 * @see app/Http/Controllers/Admin/AcademicYearController.php:77
 * @route '/admin/academic-years/{academicYear}'
 */
update.patch = (args: { academicYear: number | { id: number } } | [academicYear: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Admin\AcademicYearController::update
 * @see app/Http/Controllers/Admin/AcademicYearController.php:77
 * @route '/admin/academic-years/{academicYear}'
 */
    const updateForm = (args: { academicYear: number | { id: number } } | [academicYear: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\AcademicYearController::update
 * @see app/Http/Controllers/Admin/AcademicYearController.php:77
 * @route '/admin/academic-years/{academicYear}'
 */
        updateForm.patch = (args: { academicYear: number | { id: number } } | [academicYear: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\AcademicYearController::activate
 * @see app/Http/Controllers/Admin/AcademicYearController.php:98
 * @route '/admin/academic-years/{academicYear}/activate'
 */
export const activate = (args: { academicYear: number | { id: number } } | [academicYear: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: activate.url(args, options),
    method: 'post',
})

activate.definition = {
    methods: ["post"],
    url: '/admin/academic-years/{academicYear}/activate',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\AcademicYearController::activate
 * @see app/Http/Controllers/Admin/AcademicYearController.php:98
 * @route '/admin/academic-years/{academicYear}/activate'
 */
activate.url = (args: { academicYear: number | { id: number } } | [academicYear: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { academicYear: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { academicYear: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    academicYear: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        academicYear: typeof args.academicYear === 'object'
                ? args.academicYear.id
                : args.academicYear,
                }

    return activate.definition.url
            .replace('{academicYear}', parsedArgs.academicYear.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AcademicYearController::activate
 * @see app/Http/Controllers/Admin/AcademicYearController.php:98
 * @route '/admin/academic-years/{academicYear}/activate'
 */
activate.post = (args: { academicYear: number | { id: number } } | [academicYear: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: activate.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\AcademicYearController::activate
 * @see app/Http/Controllers/Admin/AcademicYearController.php:98
 * @route '/admin/academic-years/{academicYear}/activate'
 */
    const activateForm = (args: { academicYear: number | { id: number } } | [academicYear: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: activate.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\AcademicYearController::activate
 * @see app/Http/Controllers/Admin/AcademicYearController.php:98
 * @route '/admin/academic-years/{academicYear}/activate'
 */
        activateForm.post = (args: { academicYear: number | { id: number } } | [academicYear: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: activate.url(args, options),
            method: 'post',
        })
    
    activate.form = activateForm
/**
* @see \App\Http\Controllers\Admin\AcademicYearController::destroy
 * @see app/Http/Controllers/Admin/AcademicYearController.php:108
 * @route '/admin/academic-years/{academicYear}'
 */
export const destroy = (args: { academicYear: number | { id: number } } | [academicYear: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/academic-years/{academicYear}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\AcademicYearController::destroy
 * @see app/Http/Controllers/Admin/AcademicYearController.php:108
 * @route '/admin/academic-years/{academicYear}'
 */
destroy.url = (args: { academicYear: number | { id: number } } | [academicYear: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { academicYear: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { academicYear: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    academicYear: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        academicYear: typeof args.academicYear === 'object'
                ? args.academicYear.id
                : args.academicYear,
                }

    return destroy.definition.url
            .replace('{academicYear}', parsedArgs.academicYear.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AcademicYearController::destroy
 * @see app/Http/Controllers/Admin/AcademicYearController.php:108
 * @route '/admin/academic-years/{academicYear}'
 */
destroy.delete = (args: { academicYear: number | { id: number } } | [academicYear: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\AcademicYearController::destroy
 * @see app/Http/Controllers/Admin/AcademicYearController.php:108
 * @route '/admin/academic-years/{academicYear}'
 */
    const destroyForm = (args: { academicYear: number | { id: number } } | [academicYear: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\AcademicYearController::destroy
 * @see app/Http/Controllers/Admin/AcademicYearController.php:108
 * @route '/admin/academic-years/{academicYear}'
 */
        destroyForm.delete = (args: { academicYear: number | { id: number } } | [academicYear: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const academicYears = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
activate: Object.assign(activate, activate),
destroy: Object.assign(destroy, destroy),
}

export default academicYears