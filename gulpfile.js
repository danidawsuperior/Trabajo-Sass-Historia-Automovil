
const { src, dest, watch } = require('gulp');
const sass = require('gulp-sass')(require('sass'));

// Esto sirve para compilar Sass y generar el CSS
function compilarSass() {
    return src('scss/estilos.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(dest('css'));
}

// Vigilar cambios en los archivos SCSS
function observarCambios() {
    watch('scss/**/*.scss', compilarSass);
}

exports.default = observarCambios;
exports.compilar = compilarSass;
