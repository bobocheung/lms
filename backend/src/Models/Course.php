<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Course extends Model
{
    protected $table = 'courses';
    
    protected $fillable = [
        'title',
        'description',
        'short_description',
        'instructor_id',
        'category_id',
        'level',
        'duration',
        'price',
        'thumbnail',
        'is_published',
        'is_featured',
        'status'
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'is_featured' => 'boolean',
        'price' => 'decimal:2',
        'duration' => 'integer',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    // Relationships
    public function instructor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'instructor_id');
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function lessons(): HasMany
    {
        return $this->hasMany(Lesson::class);
    }

    public function enrollments(): HasMany
    {
        return $this->hasMany(Enrollment::class);
    }

    public function students(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'enrollments')
                    ->withPivot('progress', 'enrolled_at', 'completed_at')
                    ->withTimestamps();
    }

    public function materials(): HasMany
    {
        return $this->hasMany(Material::class);
    }

    public function assignments(): HasMany
    {
        return $this->hasMany(Assignment::class);
    }

    // Scopes
    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }

    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    public function scopeByCategory($query, $categoryId)
    {
        return $query->where('category_id', $categoryId);
    }

    public function scopeByLevel($query, $level)
    {
        return $query->where('level', $level);
    }

    public function scopeByInstructor($query, $instructorId)
    {
        return $query->where('instructor_id', $instructorId);
    }

    // Methods
    public function getEnrollmentCountAttribute(): int
    {
        return $this->enrollments()->count();
    }

    public function getAverageRatingAttribute(): float
    {
        return $this->reviews()->avg('rating') ?? 0.0;
    }

    public function getCompletionRateAttribute(): float
    {
        $totalEnrollments = $this->enrollments()->count();
        if ($totalEnrollments === 0) {
            return 0.0;
        }

        $completedEnrollments = $this->enrollments()
                                    ->whereNotNull('completed_at')
                                    ->count();

        return round(($completedEnrollments / $totalEnrollments) * 100, 2);
    }

    public function isEnrolledBy(User $user): bool
    {
        return $this->enrollments()
                    ->where('user_id', $user->id)
                    ->exists();
    }

    public function getProgressForUser(User $user): int
    {
        $enrollment = $this->enrollments()
                           ->where('user_id', $user->id)
                           ->first();

        return $enrollment ? $enrollment->progress : 0;
    }
}
