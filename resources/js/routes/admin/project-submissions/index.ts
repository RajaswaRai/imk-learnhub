import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::download
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:91
 * @route '/admin/project-submissions/{submission}/download'
 */
export const download = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: download.url(args, options),
    method: 'get',
})

download.definition = {
    methods: ["get","head"],
    url: '/admin/project-submissions/{submission}/download',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::download
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:91
 * @route '/admin/project-submissions/{submission}/download'
 */
download.url = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { submission: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { submission: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    submission: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        submission: typeof args.submission === 'object'
                ? args.submission.id
                : args.submission,
                }

    return download.definition.url
            .replace('{submission}', parsedArgs.submission.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::download
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:91
 * @route '/admin/project-submissions/{submission}/download'
 */
download.get = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: download.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::download
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:91
 * @route '/admin/project-submissions/{submission}/download'
 */
download.head = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: download.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::download
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:91
 * @route '/admin/project-submissions/{submission}/download'
 */
    const downloadForm = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: download.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::download
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:91
 * @route '/admin/project-submissions/{submission}/download'
 */
        downloadForm.get = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: download.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\ProjectAssignmentController::download
 * @see app/Http/Controllers/Admin/ProjectAssignmentController.php:91
 * @route '/admin/project-submissions/{submission}/download'
 */
        downloadForm.head = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: download.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    download.form = downloadForm
const projectSubmissions = {
    download: Object.assign(download, download),
}

export default projectSubmissions