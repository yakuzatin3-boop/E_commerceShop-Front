import { useState } from "react";
import {
Dialog,
DialogBackdrop,
DialogPanel,
DialogTitle,
} from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useCart } from "../context/CartContext";
import { useNavigate, Link } from "react-router-dom";
export default function Cart({
  open,
  setOpen,
}) {

const navigate = useNavigate();

const {
cart=[],
removeCart,
totalPrice,
increaseQty,
decreaseQty,
} = useCart();

return ( <div>
<button
onClick={() => setOpen(true)}
className="rounded-md bg-gray-950/5 px-2.5 py-1.5 text-sm font-semibold text-gray-900 hover:bg-gray-950/10"
> </button>

  <Dialog
    open={open}
    onClose={setOpen}
    className="relative z-50"
  >
    <DialogBackdrop
      transition
      className="fixed inset-0 bg-gray-500/75 transition-opacity duration-500 ease-in-out data-closed:opacity-0"
    />

    <div className="fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 sm:pl-16">
          <DialogPanel
            transition
            className="pointer-events-auto w-screen max-w-md transform transition duration-500 ease-in-out data-closed:translate-x-full sm:duration-700"
          >
            <div className="flex h-full flex-col overflow-y-auto bg-white shadow-xl">
              <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">

                <div className="flex items-start justify-between">
                  <DialogTitle className="text-lg font-medium text-gray-900">
                    Shopping Cart
                  </DialogTitle>

                  <button
                    onClick={() => setOpen(false)}
                    className="p-2 text-gray-400 hover:text-gray-500"
                  >
                    <XMarkIcon className="size-6" />
                  </button>
                </div>

                <div className="mt-8">
                  <div className="flow-root">

                    {cart.length === 0 ? (
                      <div className="text-center py-10 text-gray-500">
                        Cart is Empty
                      </div>
                    ) : (
                      <ul
                        role="list"
                        className="-my-6 divide-y divide-gray-200"
                      >
                        {cart.map((product) => (
                          <li
                            key={product._id}
                            className="flex py-6"
                          >
                            <div className="size-24 shrink-0 overflow-hidden rounded-md border border-gray-200">
                              <img
                                src={product.images?.[0]}
                                alt={product.title}
                                className="size-full object-cover"
                              />
                            </div>

                            <div className="ml-4 flex flex-1 flex-col">
                              <div>
                                <div className="flex justify-between text-base font-medium text-gray-900">

                                  <h3>
                                    <Link
                                      to={`/product/${product._id}`}
                                    >
                                      {product.title}
                                    </Link>
                                  </h3>

                                  <p className="ml-4">
                                    $
                                    {(
                                      product.price *
                                      product.qty
                                    ).toFixed(2)}
                                  </p>

                                </div>

                                <p className="mt-1 text-sm text-gray-500">
                                  {product.brand?.name}
                                </p>
                              </div>

                              <div className="flex flex-1 items-end justify-between text-sm">

                                <div className="flex items-center gap-2">

                                  <button
                                    onClick={() =>
                                      decreaseQty?.(
                                        product._id
                                      )
                                    }
                                    className="border px-2 rounded"
                                  >
                                    -
                                  </button>

                                  <span>
                                    {product.qty}
                                  </span>

                                  <button
                                    onClick={() =>
                                      increaseQty?.(
                                        product._id
                                      )
                                    }
                                    className="border px-2 rounded"
                                  >
                                    +
                                  </button>

                                </div>

                                <button
                                  onClick={() =>
                                    removeCart(
                                      product._id
                                    )
                                  }
                                  className="font-medium text-indigo-600 hover:text-indigo-500"
                                >
                                  Remove
                                </button>

                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}

                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 px-4 py-6 sm:px-6">

                <div className="flex justify-between text-base font-medium text-gray-900">
                  <p>Subtotal</p>

                  <p>
                    $
                    {(totalPrice || 0).toFixed(
                      2
                    )}
                  </p>
                </div>

                <p className="mt-0.5 text-sm text-gray-500">
                  Shipping and taxes calculated at checkout.
                </p>

                <div className="mt-6">
                  <button
                    disabled={
                      cart.length === 0
                    }
                    onClick={() =>
                      navigate(
                        "/checkout"
                      )
                    }
                    className="flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-6 py-3 text-base font-medium text-white hover:bg-indigo-700 disabled:bg-gray-400"
                  >
                    Checkout
                  </button>
                </div>

                <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
                  <p>
                    or{" "}
                    <button
                      onClick={() =>
                        setOpen(false)
                      }
                      className="font-medium text-indigo-600 hover:text-indigo-500"
                    >
                      Continue Shopping →
                    </button>
                  </p>
                </div>

              </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </div>
  </Dialog>
</div>

);
}

