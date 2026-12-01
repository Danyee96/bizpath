<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Concerns\AuthorizesSpatiePermissions;
use App\Http\Controllers\Concerns\AuthorizesUserDataScope;

abstract class Controller
{
    use AuthorizesSpatiePermissions;
    use AuthorizesUserDataScope;
}
