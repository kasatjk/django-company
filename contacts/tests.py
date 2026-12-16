from django.test import SimpleTestCase


class ContactPageTests(SimpleTestCase):
    def test_contacts_index_lists_each_region(self):
        response = self.client.get('/contacts/')

        self.assertEqual(response.status_code, 200)
        for slug, region in (
            ('ukraine', 'Україна'),
            ('kosovo', 'Косово'),
            ('transnistria', 'Придністров’я'),
        ):
            with self.subTest(region=region):
                self.assertContains(response, region)
                self.assertContains(response, f'href="/contacts/{slug}/"')
        self.assertNotContains(response, 'contactDemoForm')
        self.assertEqual(response.content.count(b'class="card sharp-box--interactive"'), 3)

    def test_regional_contact_pages_render(self):
        regions = (
            ('ukraine', 'Україна', 'Одеса', 'вулиця Садова, 3, Одеса, Одеська Область, Україна'),
            ('kosovo', 'Косово', 'Косово', '12, Agim Ramadani, Prishtine'),
            ('transnistria', 'Придністров’я', 'Придністров’я', '54A, Strada Sverdlov, Tiraspol'),
        )

        for slug, region, office, address in regions:
            with self.subTest(region=region):
                response = self.client.get(f'/contacts/{slug}/')

                self.assertEqual(response.status_code, 200)
                self.assertContains(response, region)
                self.assertContains(response, office)
                self.assertContains(response, address)
                for field_id in (
                    'contactDemoForm',
                    'contactSuccessAlert',
                    'contactName',
                    'contactEmail',
                    'contactTopic',
                    'contactMessage',
                ):
                    with self.subTest(field=field_id):
                        self.assertContains(response, f'id="{field_id}"')

    def test_unknown_paths_render_custom_not_found_page(self):
        invalid_paths = (
            '/unknown/',
            '/about/not-a-page/',
            '/management/not-a-page/',
            '/news/not-a-page/',
            '/contacts/not-a-region/',
        )

        for debug in (False, True):
            with self.settings(DEBUG=debug):
                for path in invalid_paths:
                    with self.subTest(debug=debug, path=path):
                        response = self.client.get(path)

                        self.assertEqual(response.status_code, 404)
                        self.assertTemplateUsed(response, '404.html')
                        self.assertContains(response, 'Сторінку', status_code=404)