"use strict";
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppController = void 0;
var common_1 = require("@nestjs/common");
// =========================
// DATABASE MAHASISWA
// =========================
var mahasiswa = [
    {
        id: 1,
        nim: '2311001',
        nama: 'Budi',
        jurusan: 'Informatika',
        semester: 4,
        email: '[budi@gmail.com](mailto:budi@gmail.com)',
        hp: '08123456789',
    },
    {
        id: 2,
        nim: '2311002',
        nama: 'Siti',
        jurusan: 'Sistem Informasi',
        semester: 2,
        email: '[siti@gmail.com](mailto:siti@gmail.com)',
        hp: '08129876543',
    },
    {
        id: 3,
        nim: '2311003',
        nama: 'Andi',
        jurusan: 'Teknik Industri',
        semester: 6,
        email: '[andi@gmail.com](mailto:andi@gmail.com)',
        hp: '081212121212',
    },
];
// =========================
// DATABASE MATAKULIAH
// =========================
var matakuliah = [
    {
        id: 1,
        kode: 'IF101',
        nama: 'Pemrograman Web',
        sks: 3,
        semester: 4,
        jurusan: 'Informatika',
        dosen: 'Pak Budi',
    },
    {
        id: 2,
        kode: 'IF102',
        nama: 'Basis Data',
        sks: 3,
        semester: 3,
        jurusan: 'Informatika',
        dosen: 'Bu Siti',
    },
    {
        id: 3,
        kode: 'IF103',
        nama: 'Jaringan Komputer',
        sks: 2,
        semester: 4,
        jurusan: 'Informatika',
        dosen: 'Pak Andi',
    },
];
var AppController = function () {
    var _classDecorators = [(0, common_1.Controller)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _instanceExtraInitializers = [];
    var _getMahasiswa_decorators;
    var _getMatakuliah_decorators;
    var AppController = _classThis = /** @class */ (function () {
        function AppController_1() {
            __runInitializers(this, _instanceExtraInitializers);
        }
        AppController_1.prototype.getMahasiswa = function () {
            return mahasiswa;
        };
        AppController_1.prototype.getMatakuliah = function () {
            return matakuliah;
        };
        return AppController_1;
    }());
    __setFunctionName(_classThis, "AppController");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _getMahasiswa_decorators = [(0, common_1.Get)('mahasiswa')];
        _getMatakuliah_decorators = [(0, common_1.Get)('matakuliah')];
        __esDecorate(_classThis, null, _getMahasiswa_decorators, { kind: "method", name: "getMahasiswa", static: false, private: false, access: { has: function (obj) { return "getMahasiswa" in obj; }, get: function (obj) { return obj.getMahasiswa; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _getMatakuliah_decorators, { kind: "method", name: "getMatakuliah", static: false, private: false, access: { has: function (obj) { return "getMatakuliah" in obj; }, get: function (obj) { return obj.getMatakuliah; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        AppController = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return AppController = _classThis;
}();
exports.AppController = AppController;
