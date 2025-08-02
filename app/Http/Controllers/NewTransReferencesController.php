<?php

namespace App\Http\Controllers;
use App\Models\trans_references;
use Illuminate\Http\Request;

class NewTransReferencesController extends Controller
{
    //
    public function getTransDetails()
    {
        $transDetails = trans_references::orderBy('TransID', 'desc')
                                        ->get(['TransID', 'TransAmount']);
        return response()->json($transDetails);
    }
}
