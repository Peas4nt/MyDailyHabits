<?php

test('the application redirects guest from home to login', function () {
    $response = $this->get('/');

    $response->assertRedirect(route('login'));
});
