<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('project_assignments', function (Blueprint $table) {
            $table->unsignedInteger('sort_order')->default(0)->after('stage');
        });

        Schema::table('project_assignments', function (Blueprint $table) {
            $table->dropUnique(['stage']);
            $table->index('stage');
        });

        DB::table('project_assignments')
            ->orderBy('id')
            ->get()
            ->each(function (object $assignment): void {
                DB::table('project_assignments')
                    ->where('id', $assignment->id)
                    ->update(['sort_order' => $assignment->id]);
            });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('project_assignments', function (Blueprint $table) {
            $table->dropIndex(['stage']);
            $table->unique('stage');
            $table->dropColumn('sort_order');
        });
    }
};
