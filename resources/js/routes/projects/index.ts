import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\ProjectSubmissionController::show
 * @see app/Http/Controllers/ProjectSubmissionController.php:16
 * @route '/projects/stage/{stage}'
 */
export const show = (args: { stage: string | number } | [stage: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/projects/stage/{stage}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ProjectSubmissionController::show
 * @see app/Http/Controllers/ProjectSubmissionController.php:16
 * @route '/projects/stage/{stage}'
 */
show.url = (args: { stage: string | number } | [stage: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { stage: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    stage: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        stage: args.stage,
                }

    return show.definition.url
            .replace('{stage}', parsedArgs.stage.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ProjectSubmissionController::show
 * @see app/Http/Controllers/ProjectSubmissionController.php:16
 * @route '/projects/stage/{stage}'
 */
show.get = (args: { stage: string | number } | [stage: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ProjectSubmissionController::show
 * @see app/Http/Controllers/ProjectSubmissionController.php:16
 * @route '/projects/stage/{stage}'
 */
show.head = (args: { stage: string | number } | [stage: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ProjectSubmissionController::show
 * @see app/Http/Controllers/ProjectSubmissionController.php:16
 * @route '/projects/stage/{stage}'
 */
    const showForm = (args: { stage: string | number } | [stage: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ProjectSubmissionController::show
 * @see app/Http/Controllers/ProjectSubmissionController.php:16
 * @route '/projects/stage/{stage}'
 */
        showForm.get = (args: { stage: string | number } | [stage: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ProjectSubmissionController::show
 * @see app/Http/Controllers/ProjectSubmissionController.php:16
 * @route '/projects/stage/{stage}'
 */
        showForm.head = (args: { stage: string | number } | [stage: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\ProjectSubmissionController::store
 * @see app/Http/Controllers/ProjectSubmissionController.php:67
 * @route '/projects/stage/{stage}'
 */
export const store = (args: { stage: string | number } | [stage: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/projects/stage/{stage}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ProjectSubmissionController::store
 * @see app/Http/Controllers/ProjectSubmissionController.php:67
 * @route '/projects/stage/{stage}'
 */
store.url = (args: { stage: string | number } | [stage: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { stage: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    stage: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        stage: args.stage,
                }

    return store.definition.url
            .replace('{stage}', parsedArgs.stage.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ProjectSubmissionController::store
 * @see app/Http/Controllers/ProjectSubmissionController.php:67
 * @route '/projects/stage/{stage}'
 */
store.post = (args: { stage: string | number } | [stage: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\ProjectSubmissionController::store
 * @see app/Http/Controllers/ProjectSubmissionController.php:67
 * @route '/projects/stage/{stage}'
 */
    const storeForm = (args: { stage: string | number } | [stage: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ProjectSubmissionController::store
 * @see app/Http/Controllers/ProjectSubmissionController.php:67
 * @route '/projects/stage/{stage}'
 */
        storeForm.post = (args: { stage: string | number } | [stage: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\ProjectSubmissionController::download
 * @see app/Http/Controllers/ProjectSubmissionController.php:110
 * @route '/projects/assignments/{assignment}/download'
 */
export const download = (args: { assignment: number | { id: number } } | [assignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: download.url(args, options),
    method: 'get',
})

download.definition = {
    methods: ["get","head"],
    url: '/projects/assignments/{assignment}/download',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ProjectSubmissionController::download
 * @see app/Http/Controllers/ProjectSubmissionController.php:110
 * @route '/projects/assignments/{assignment}/download'
 */
download.url = (args: { assignment: number | { id: number } } | [assignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { assignment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { assignment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    assignment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        assignment: typeof args.assignment === 'object'
                ? args.assignment.id
                : args.assignment,
                }

    return download.definition.url
            .replace('{assignment}', parsedArgs.assignment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ProjectSubmissionController::download
 * @see app/Http/Controllers/ProjectSubmissionController.php:110
 * @route '/projects/assignments/{assignment}/download'
 */
download.get = (args: { assignment: number | { id: number } } | [assignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: download.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ProjectSubmissionController::download
 * @see app/Http/Controllers/ProjectSubmissionController.php:110
 * @route '/projects/assignments/{assignment}/download'
 */
download.head = (args: { assignment: number | { id: number } } | [assignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: download.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ProjectSubmissionController::download
 * @see app/Http/Controllers/ProjectSubmissionController.php:110
 * @route '/projects/assignments/{assignment}/download'
 */
    const downloadForm = (args: { assignment: number | { id: number } } | [assignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: download.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ProjectSubmissionController::download
 * @see app/Http/Controllers/ProjectSubmissionController.php:110
 * @route '/projects/assignments/{assignment}/download'
 */
        downloadForm.get = (args: { assignment: number | { id: number } } | [assignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: download.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ProjectSubmissionController::download
 * @see app/Http/Controllers/ProjectSubmissionController.php:110
 * @route '/projects/assignments/{assignment}/download'
 */
        downloadForm.head = (args: { assignment: number | { id: number } } | [assignment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: download.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    download.form = downloadForm
const projects = {
    show: Object.assign(show, show),
store: Object.assign(store, store),
download: Object.assign(download, download),
}

export default projects