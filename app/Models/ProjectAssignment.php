<?php

namespace App\Models;

use Database\Factories\ProjectAssignmentFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['stage', 'sort_order', 'title', 'description', 'due_at', 'is_published'])]
class ProjectAssignment extends Model
{
    /** @use HasFactory<ProjectAssignmentFactory> */
    use HasFactory;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'stage' => 'integer',
            'sort_order' => 'integer',
            'due_at' => 'datetime',
            'is_published' => 'boolean',
        ];
    }

    /**
     * @return HasMany<ProjectSubmission, $this>
     */
    public function submissions(): HasMany
    {
        return $this->hasMany(ProjectSubmission::class);
    }
}
