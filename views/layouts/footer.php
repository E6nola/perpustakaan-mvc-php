    </main>
    <footer class="sn-php-footer">
        <div class="sn-php-footer-inner">
            <span><strong>Muhammad Sultan Hafidz Herawan</strong> · A12.2024.07163 · S1 Sistem Informasi · Fakultas Teknologi Cerdas (FTC) · UDINUS</span>
            <span>Inventaris Perpustakaan PHP 8 Native MVC</span>
        </div>
    </footer>
    <script>
        document.addEventListener('DOMContentLoaded', function () {
            const fileInput = document.getElementById('gambar');
            const preview = document.getElementById('preview-cover');
            const emptyCoverBox = document.getElementById('empty-cover-box');

            if (fileInput && preview) {
                fileInput.addEventListener('change', function () {
                    const file = this.files[0];
                    if (!file) {
                        return;
                    }

                    const reader = new FileReader();
                    reader.onload = function (event) {
                        preview.src = event.target.result;
                        preview.classList.remove('d-none');
                        if (emptyCoverBox) {
                            emptyCoverBox.classList.add('d-none');
                        }
                    };
                    reader.readAsDataURL(file);
                });
            }
        });
    </script>
</body>
</html>
