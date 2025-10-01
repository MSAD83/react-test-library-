import { render, fireEvent } from "@testing-library/react";
import Counter from "./Counter";

describe(Counter, () => {
 it ('testing rendering counter', ()=>{
    const {getByTestId,getByRole} =  render(<Counter initialCount={0}/>)
    const countValue = Number(getByTestId("count").textContent);
    expect(countValue).toEqual(0)
    // const button = getByRole("button", name:'increment')
    // fireEvent.click()
 });
it ('testing Increment button ', ()=>{
    const {getByTestId,getByRole} =  render(<Counter initialCount={0}/>)
    const button = getByRole("button", {name:'Increment'});
    expect(Number(getByTestId("count").textContent)).toEqual(0)
    fireEvent.click(button)
    expect(Number(getByTestId("count").textContent)).toEqual(1);
})

it ('testing Decrement button', ()=>{
    const {getByTestId,getByRole} =  render(<Counter initialCount={0}/>)
    const button = getByRole("button", {name:'Decrement'})
    expect(Number(getByTestId("count").textContent)).toEqual(0);
    fireEvent.click(button)
    expect(Number(getByTestId("count").textContent)).toEqual(-1);
    // expect(countValue).toEqual(0)

 });
 it ('testing Restart button', ()=>{
    const {getByTestId,getByRole} =  render(<Counter initialCount={50}/>)
    const resetbttn = getByRole("button", {name:'Restart'});
    expect(Number(getByTestId("count").textContent)).toEqual(50);
    fireEvent.click(resetbttn)
    expect(Number(getByTestId("count").textContent)).toEqual(0);
    // expect(countValue).toEqual(0)
 });
 it ('testing Invert button', ()=>{
    const {getByTestId,getByRole} =  render(<Counter initialCount={50}/>)
    const switchbttn = getByRole("button", {name:'Switch Signs'});
    expect(Number(getByTestId("count").textContent)).toEqual(50);
    fireEvent.click(switchbttn)
    expect(Number(getByTestId("count").textContent)).toEqual(-50);
    // expect(countValue).toEqual(0)
 });

});
