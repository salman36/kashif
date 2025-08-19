<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateUsersTable extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->string('password');

            // Role-based system: 'super_admin', 'admin', 'driver', etc.
            $table->enum('role', ['super_admin', 'admin', 'driver'])->default('driver');

            // Company relation (nullable for Super Admins)
            $table->unsignedBigInteger('company_id')->nullable();

            $table->foreign('company_id')
                  ->references('id')
                  ->on('companies')
                  ->onDelete('set null');

            $table->rememberToken();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('users');
    }
}
