import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\SandboxController::index
 * @see app/Http/Controllers/SandboxController.php:14
 * @route '/sandbox'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/sandbox',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SandboxController::index
 * @see app/Http/Controllers/SandboxController.php:14
 * @route '/sandbox'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SandboxController::index
 * @see app/Http/Controllers/SandboxController.php:14
 * @route '/sandbox'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SandboxController::index
 * @see app/Http/Controllers/SandboxController.php:14
 * @route '/sandbox'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\SandboxController::index
 * @see app/Http/Controllers/SandboxController.php:14
 * @route '/sandbox'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\SandboxController::index
 * @see app/Http/Controllers/SandboxController.php:14
 * @route '/sandbox'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\SandboxController::index
 * @see app/Http/Controllers/SandboxController.php:14
 * @route '/sandbox'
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
* @see \App\Http\Controllers\SandboxController::run
 * @see app/Http/Controllers/SandboxController.php:27
 * @route '/sandbox/run'
 */
export const run = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: run.url(options),
    method: 'post',
})

run.definition = {
    methods: ["post"],
    url: '/sandbox/run',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SandboxController::run
 * @see app/Http/Controllers/SandboxController.php:27
 * @route '/sandbox/run'
 */
run.url = (options?: RouteQueryOptions) => {
    return run.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SandboxController::run
 * @see app/Http/Controllers/SandboxController.php:27
 * @route '/sandbox/run'
 */
run.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: run.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\SandboxController::run
 * @see app/Http/Controllers/SandboxController.php:27
 * @route '/sandbox/run'
 */
    const runForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: run.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SandboxController::run
 * @see app/Http/Controllers/SandboxController.php:27
 * @route '/sandbox/run'
 */
        runForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: run.url(options),
            method: 'post',
        })
    
    run.form = runForm
const sandbox = {
    index: Object.assign(index, index),
run: Object.assign(run, run),
}

export default sandbox