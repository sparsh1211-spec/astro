<?php

namespace App\Http\Controllers;

use App\Models\Course;
use Illuminate\Http\Request;

class CourseController extends Controller
{
    // GET /api/courses
    public function index()
    {
        return response()->json(Course::all(), 200);
    }

    // POST /api/courses
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric',
            'thumbnail' => 'nullable|string',
            'video_url' => 'nullable|string',
        ]);

        $course = Course::create($request->all());

        return response()->json($course, 201);
    }

    // GET /api/courses/{course}
    public function show(Course $course)
    {
        return response()->json($course, 200);
    }

    // PUT /api/courses/{course}
    public function update(Request $request, Course $course)
    {
        $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'sometimes|required|string',
            'price' => 'sometimes|required|numeric',
            'thumbnail' => 'nullable|string',
            'video_url' => 'nullable|string',
        ]);

        $course->update($request->all());

        return response()->json($course, 200);
    }

    // DELETE /api/courses/{course}
    public function destroy(Course $course)
    {
        $course->delete();
        return response()->json(null, 204);
    }
}
