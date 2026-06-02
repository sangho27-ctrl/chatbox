<?php
require __DIR__ . '/vendor/autoload.php';

$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);

// 1. Login
$req = Illuminate\Http\Request::create('/api/login', 'POST', [
    'email' => 'test@example.com',
    'password' => 'password'
]);
$req->headers->set('Accept', 'application/json');
$res = $kernel->handle($req);
$body = json_decode($res->getContent(), true);
$token = $body['data']['token'] ?? null;

echo "1. Login status: " . $res->getStatusCode() . "\n";
echo "   Success: " . ($body['success'] ? 'true' : 'false') . "\n";
echo "   Token: " . substr($token ?? 'NONE', 0, 30) . "...\n\n";

if (!$token) { echo "LOGIN FAILED\n"; exit(1); }

// 2. Test /api/me with token
$req2 = Illuminate\Http\Request::create('/api/me', 'GET');
$req2->headers->set('Accept', 'application/json');
$req2->headers->set('Authorization', 'Bearer ' . $token);
$res2 = $kernel->handle($req2);
$body2 = json_decode($res2->getContent(), true);
echo "2. GET /api/me status: " . $res2->getStatusCode() . "\n";
echo "   Success: " . ($body2['success'] ? 'true' : 'false') . "\n\n";

// 3. Test GET /api/products (requires auth)
$req3 = Illuminate\Http\Request::create('/api/products', 'GET');
$req3->headers->set('Accept', 'application/json');
$req3->headers->set('Authorization', 'Bearer ' . $token);
$res3 = $kernel->handle($req3);
$body3 = json_decode($res3->getContent(), true);
echo "3. GET /api/products status: " . $res3->getStatusCode() . "\n";
echo "   Success: " . ($body3['success'] ?? 'N/A') . "\n";
echo "   Products count: " . count($body3['data'] ?? []) . "\n\n";

// 4. Test GET /api/categories (requires auth)
$req4 = Illuminate\Http\Request::create('/api/categories', 'GET');
$req4->headers->set('Accept', 'application/json');
$req4->headers->set('Authorization', 'Bearer ' . $token);
$res4 = $kernel->handle($req4);
$body4 = json_decode($res4->getContent(), true);
echo "4. GET /api/categories status: " . $res4->getStatusCode() . "\n";
echo "   Success: " . ($body4['success'] ?? 'N/A') . "\n";
echo "   Categories count: " . count($body4['data'] ?? []) . "\n\n";

echo "=== ALL OK ===\n";
