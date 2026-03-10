<script setup lang="ts">
import { Undo2 } from 'lucide-vue-next';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Instagram } from 'lucide-vue-next';
import { Mail } from 'lucide-vue-next';
import { Phone } from 'lucide-vue-next';
</script>

<template>
    <div class="relative min-h-screen flex sm:flex-row">
        <img
            src="/images/selfiereal.jpg"
            alt="Selfie"
            class="hidden h-screen w-auto sm:block"
        />
        <img
            src="/images/selfiereal.jpg"
            alt="Selfie mobile"
            class="absolute inset-0 block h-full w-full object-cover sm:hidden"
        />
        <div class="relative hidden flex-1 overflow-hidden sm:block">
            <img
                src="/images/selfiereal.jpg"
                alt="Selfie background"
                class="absolute inset-0 h-full w-full object-cover"
            />
            <div class="absolute inset-0 bg-black/70 backdrop-blur-md"></div>
            <div class="relative z-10 hidden h-full flex-col items-center justify-center gap-8 px-6 text-white sm:flex">
                <div class="w-[66%] space-y-4 font-['NeueHaasGrotText65']">
                    <div class="flex items-center gap-3 text-sm  tracking-[0.16em] text-white/85">
                        <Instagram class="h-4 w-4" />
                        <span>@molineroteo</span>
                    </div>
                    <div class="flex items-center gap-3 text-sm uppercase tracking-[0.16em] text-white/85">
                        <Phone class="h-4 w-4" />
                        <span>+34 623 176 708</span>
                    </div>
                    <div class="flex items-center gap-3 text-sm e tracking-[0.16em] text-white/85">
                        <Mail class="h-4 w-4" />
                        <span>teo.molinero.wrk@gmail.com</span>
                    </div>
                </div>

                <div class="relative flex h-[66%] w-[66%] items-center justify-center border border-white/15 bg-white/5">
                    <Dialog>
                        <DialogTrigger as-child>
                        <button
                            type="button"
                            class="border border-white/40 px-6 py-3 uppercase tracking-[0.16em] font-['NeueHaasGrotText65'] text-sm transition-colors hover:bg-white/15 rounded-none"
                        >
                            Contacto
                        </button>
                        </DialogTrigger>
                        <DialogContent
                            :use-portal="false"
                            :inline="true"
                            class="bg-white/5 text-white border border-white/15 backdrop-blur-md font-['NeueHaasGrotText65'] rounded-none"
                        >
                            <DialogHeader>
                                <DialogTitle class="text-white">Enviar correo</DialogTitle>
                                <DialogDescription class="text-white/70">
                                    Completa el formulario para abrir tu cliente de correo.
                                </DialogDescription>
                            </DialogHeader>
                            <form
                                action="mailto:teo.molinero.wrk@gmail.com"
                                method="post"
                                enctype="text/plain"
                                class="mt-4 space-y-4"
                            >
                                <div class="space-y-2">
                                <Label for="contact-name" class="text-white">Nombre</Label>
                                <Input id="contact-name" name="name" type="text" class="text-white rounded-none" />
                            </div>
                            <div class="space-y-2">
                                <Label for="contact-email" class="text-white">Email</Label>
                                <Input id="contact-email" name="email" type="email" class="text-white rounded-none" />
                            </div>
                            <div class="space-y-2">
                                <Label for="contact-message" class="text-white">Mensaje</Label>
                                <Input id="contact-message" name="message" type="text" class="text-white rounded-none" />
                            </div>
                            <DialogFooter class="pt-2">
                                <button
                                    type="submit"
                                    class="w-full border border-white/40 px-4 py-2 uppercase tracking-[0.16em] text-sm transition-colors hover:bg-white/15 rounded-none"
                                >
                                    Enviar
                                </button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
        </div>
        <div class="absolute right-0 top-1/2 z-30 -translate-y-1/2 sm:hidden">
            <Sheet>
                <SheetTrigger as-child>
                    <button
                        type="button"
                        class="border border-black/40 bg-white/80 px-2 py-4 uppercase tracking-[0.16em] font-['NeueHaasGrotText65'] text-[0.6rem] text-black backdrop-blur transition-colors hover:bg-white rounded-none"
                        style="writing-mode: vertical-rl;"
                    >
                        Contacto
                    </button>
                </SheetTrigger>
                <SheetContent
                    side="right"
                    class="bg-white/5 text-white border border-white/15 backdrop-blur-md font-['NeueHaasGrotText65'] rounded-none top-24 h-[calc(100%-6rem)] left-0 right-0 w-full p-6"
                    overlay-class="top-24 h-[calc(100%-6rem)] bg-black/50"
                >
                    <SheetHeader>
                        <SheetTitle class="text-white">Enviar correo</SheetTitle>
                        <SheetDescription class="text-white/70">
                            Completa el formulario para abrir tu cliente de correo.
                        </SheetDescription>
                    </SheetHeader>
                    <div class="mx-auto mt-4 w-full max-w-sm space-y-6">
                        <div class="space-y-4">
                            <div class="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-white/85">
                                <Instagram class="h-4 w-4" />
                                <span>@molineroteo</span>
                            </div>
                            <div class="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-white/85">
                                <Phone class="h-4 w-4" />
                                <span>+34 623 176 708</span>
                            </div>
                            <div class="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-white/85">
                                <Mail class="h-4 w-4" />
                                <span>teo.molinero.wrk@gmail.com</span>
                            </div>
                        </div>
                        <form
                            action="mailto:teo.molinero.wrk@gmail.com"
                            method="post"
                            enctype="text/plain"
                            class="space-y-4"
                        >
                            <div class="space-y-2">
                                <Label for="contact-name-mobile" class="text-white">Nombre</Label>
                                <Input id="contact-name-mobile" name="name" type="text" class="text-white rounded-none" />
                            </div>
                            <div class="space-y-2">
                                <Label for="contact-email-mobile" class="text-white">Email</Label>
                                <Input id="contact-email-mobile" name="email" type="email" class="text-white rounded-none" />
                            </div>
                            <div class="space-y-2">
                                <Label for="contact-message-mobile" class="text-white">Mensaje</Label>
                                <Input id="contact-message-mobile" name="message" type="text" class="text-white rounded-none" />
                            </div>
                            <SheetFooter class="pt-2">
                                <button
                                    type="submit"
                                    class="w-full border border-white/40 px-4 py-2 uppercase tracking-[0.16em] text-xs transition-colors hover:bg-white/15 rounded-none"
                                >
                                    Enviar
                                </button>
                            </SheetFooter>
                        </form>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
        <img
            src="/images/Contact.png"
            alt="Contact"
            class="absolute left-0 top-0 z-20 w-[320px] h-auto"
        />
        <RouterLink
            :to="{ name: 'home' }"
            class="absolute right-4 top-4 z-20 inline-flex"
            aria-label="Volver a Home"
        >
            <Undo2 class="h-7 w-7 text-black sm:text-white" />
        </RouterLink>
    </div>
</template>


<style scoped>
@font-face {
  font-family: 'NeueHaasGrotText65';
  src: url('/fonts/neuehaasgrottext-65medium-trial.otf') format('opentype');
  font-display: swap;
}

:deep([data-slot="dialog-close"]) {
  border-radius: 0;
}
</style>
